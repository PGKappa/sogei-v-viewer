import data from "../../data";
import pages from "./pages";
import webfontConfig from "../../webfontconfig";
import { pageDelegates } from "./lifecycle";

export { data };
export { pages };
export { webfontConfig };
export { pageDelegates };

const GameOptions = {
  data,
  pages,
  webfontConfig,
  initializePages,
  pageDelegates,
};
export default GameOptions;

// Share of page_main_duration given to the MAIN page (principali), per game
// (data.statics.gameName); the rest goes to SECONDARY (accoppiate).
// A game can map to an object keyed by game_total_duration (seconds),
// with a `default` entry for durations not listed.
export const MAIN_SPLIT_RATIO_BY_GAME = {
  horses: 24 / 41, // 41s = 24s + 17s
  dogs: {
    240: 22 / 37, // 4 min: 37s = 22s + 15s
    300: 22 / 38, // 5 min: 38s = 22s + 16s
    default: 22 / 38,
  },
  default: 23 / 38, // 38s = 23s + 15s
};

function getMainSplitRatio(gameName, gameTotalDuration) {
  const rule =
    MAIN_SPLIT_RATIO_BY_GAME[gameName] || MAIN_SPLIT_RATIO_BY_GAME.default;
  if (typeof rule === "number") return rule;
  return rule[gameTotalDuration] || rule.default;
}

export function getMainSplitDurations(
  totalMainDuration,
  gameName,
  gameTotalDuration
) {
  const ratio = getMainSplitRatio(gameName, gameTotalDuration);
  const main = Math.round(totalMainDuration * ratio);
  return { main, secondary: totalMainDuration - main };
}

// Page durations (seconds) per game and game_total_duration that replace the
// backend's page_main_duration / page_trifecta_duration /
// page_results_duration. The backend sends one set of page durations per
// channel (the 5-minute one) but the event duration changes per event, so
// durations other than the backend's must be defined here.
const PAGE_DURATIONS_BY_EVENT_DURATION = {
  dogs: {
    240: { main: 22, secondary: 15, trifecta: 15, results: 31 }, // cani 4 min
    // cani 5 min: tempi diversi per numero di corridori (layout 6 o 8)
    300: {
      6: { main: 22, secondary: 16, trifecta: 16, results: 31 },
      // 8 corridori: accoppiate 2 x 10s, trio in ordine 4 x 10s
      8: { main: 20, secondary: 20, trifecta: 40, results: 30 },
    },
  },
  horses: {
    // cavalli: stessi tempi per ogni durata dell'evento
    default: { main: 19, secondary: 10, trifecta: 10, results: 30 },
  },
};

// An entry can also be keyed by racers layout (6 or 8) of the current event.
function getPageDurations(statics, racersLayout) {
  const byDuration = PAGE_DURATIONS_BY_EVENT_DURATION[statics.gameName];
  let override =
    byDuration &&
    (byDuration[statics.game_total_duration] || byDuration.default);
  if (override && override.main === undefined) {
    override = override[racersLayout] || override[6];
  }
  if (override) return override;

  const { main, secondary } = getMainSplitDurations(
    statics.page_main_duration,
    statics.gameName,
    statics.game_total_duration
  );
  return {
    main,
    secondary,
    trifecta: statics.page_trifecta_duration,
    results: statics.page_results_duration,
  };
}

// Games whose countdown is laid out backwards from the race: whole
// MAIN/SECONDARY/TRIFECTA cycles (so the first page is a full MAIN and the
// last one a full TRIFECTA), then RESULTS, and the VIDEO page takes whatever
// is left (the video holds on its last frame).
// Keyed by gameName, then by game_total_duration (seconds).
const END_ON_TRIFECTA = {
  dogs: [240, 300], // cani 4 e 5 minuti
};

function shouldEndOnTrifecta(gameName, gameTotalDuration) {
  const durations = END_ON_TRIFECTA[gameName];
  return !!durations && durations.indexOf(gameTotalDuration) !== -1;
}

// A page of N seconds spans start..end with start - end = N - 1; the last
// page also covers countdown 0 (race start).
// `headDuration` is the minimum time to keep for the VIDEO (or ERROR) page.
function buildPagesEndingOnTrifecta(
  cycle,
  totalDuration,
  isVoid,
  headDuration,
  resultsDuration
) {
  const cycleLength = cycle.reduce((sum, p) => sum + p.duration, 0);
  const results = isVoid ? 0 : resultsDuration;
  const fullCycles = Math.max(
    1,
    Math.floor((totalDuration - headDuration - results) / cycleLength)
  );
  const cyclesTop = fullCycles * cycleLength;

  const out = [];
  if (isVoid) {
    out.push({ id: pages.ERROR, start: totalDuration, end: cyclesTop + 1 });
  } else {
    const resultStart = cyclesTop + results;
    out.push({ id: pages.VIDEO, start: totalDuration, end: resultStart + 1 });
    out.push({ id: pages.RESULTS, start: resultStart, end: cyclesTop + 1 });
  }

  let start = cyclesTop;
  for (let c = 0; c < fullCycles; c++) {
    cycle.forEach((page) => {
      const end = start - page.duration + 1;
      out.push({ id: page.id, start: start, end: end });
      start = end - 1;
    });
  }
  out[out.length - 1].end = 0;

  return out;
}

export function initializePages() {
  const statics = data.statics,
    videoStart = statics.game_total_duration;

  const previous = data.event.previous;
  const isVoid = !previous || previous.isVoid;
  const videoDuration =
    (!isVoid && previous.video && previous.video.duration) || 120;

  const current = data.event && data.event.current;
  const durations = getPageDurations(
    statics,
    (current && current.racersLayout) || 6
  );

  const cycle = [
    {
      id: pages.MAIN,
      duration: durations.main,
    },
    {
      id: pages.SECONDARY,
      duration: durations.secondary,
    },
    {
      id: pages.TRIFECTA,
      duration: durations.trifecta,
    },
  ];

  if (shouldEndOnTrifecta(statics.gameName, statics.game_total_duration)) {
    data.pages = buildPagesEndingOnTrifecta(
      cycle,
      statics.game_total_duration,
      isVoid,
      isVoid ? statics.page_error_duration : videoDuration,
      durations.results
    );
    console.log(data.pages);
    return;
  }

  if (isVoid) {
    data.pages = [
      {
        id: pages.ERROR,
        start: videoStart,
        end: videoStart - statics.page_error_duration,
      },
    ];
  } else {
    const videoEnd = videoStart - videoDuration,
      resultStart = videoEnd - 1,
      resultEnd = resultStart - durations.results;

    data.pages = [
      {
        id: pages.VIDEO,
        start: videoStart,
        end: videoEnd,
      },
      {
        id: pages.RESULTS,
        start: resultStart,
        end: resultEnd,
      },
    ];
  }

  var leftTime = data.pages[data.pages.length - 1].end;

  while (leftTime > 1) {
    var currentCycle = [...cycle];
    currentCycle.forEach((x, idx) => {
      if (leftTime > 1) {
        leftTime--;

        var start = leftTime;
        leftTime -= cycle[idx].duration - 1;
        //var end = ( leftTime > 0 ? leftTime : 1 );
        var end = leftTime > 1 ? leftTime : 0;
        data.pages.push({ id: cycle[idx].id, start: start, end: end });
      }
    });
  }

  console.log(data.pages);
}
