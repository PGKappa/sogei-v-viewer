import data from "../../data";
import pages from "./pages";
import { applyRacersClass, racersLayoutOf } from "../../racers";

import {
  getMainPageOptions as getMainPageV1Options,
  getTrifectaPageOptions as getTrifectaPageV1Options,
  getVideoPageOptions as getVideoPageV1Options,
  getResultPageOptions as getResultPageV1Options,
} from "../v1/data-facade";

// Layout (6 o 8 corridori) dell'evento mostrato dalla pagina, applicato
// anche come classe del <body> (racers-6 / racers-8).
function applyRacersLayoutOf(event) {
  const layout = (event && event.racersLayout) || racersLayoutOf(event);
  applyRacersClass(layout);
  return layout;
}

export function getErrorPageOptions() {
  return {
    cmd: "go-page",
    page: pages.ERROR,
    data: {},
  };
}
export function getVideoPageOptions() {
  const videoPageV1Options = getVideoPageV1Options();
  document.body.classList.remove("dogs");
  document.body.classList.remove("harness");
  document.body.classList.remove("horses");
  document.body.classList.add(videoPageV1Options.data.gameName);
  const racersLayout = applyRacersLayoutOf(data.event.previous);
  //console.warn(videoPageV1Options.data);
  return {
    ...videoPageV1Options,
    data: {
      ...videoPageV1Options.data,
      racersLayout,
      showTagReal: true,
    },
  };
}

export function getResultPageOptions() {
  const resultPageV1Options = getResultPageV1Options();

  document.body.classList.remove("dogs");
  document.body.classList.remove("harness");
  document.body.classList.remove("horses");
  document.body.classList.add(resultPageV1Options.data.gameName);
  const racersLayout = applyRacersLayoutOf(data.event.previous);

  return {
    ...resultPageV1Options,
    data: {
      ...resultPageV1Options.data,
      racersLayout,
      headerVersion: "v2",
      footerVersion: "v2",
      showTagReal: true,
    },
  };
}

export function getMainPageOptions() {
  const mainPageV1Options = getMainPageV1Options();
  const racersLayout = applyRacersLayoutOf(data.event.current);
  //console.log("MAIN PAGE", mainPageV1Options.data);
  return {
    ...mainPageV1Options,
    data: {
      ...mainPageV1Options.data,
      racersLayout,
      headerVersion: "v2",
      footerVersion: "v2",
      showTagReal: true,
    },
  };
}

// Durata (secondi) della pagina `pageId` in corso, dalla scaletta delle
// pagine: serve alla grafica a 8 per dividere il tempo tra le sue
// sotto-pagine (accoppiate in 2 metà, trio in ordine in 4 pagine).
function currentPageDuration(pageId, fallback) {
  const now = data.countdown;
  const page = (data.pages || []).find(
    (p) => p.id === pageId && p.start >= now && p.end <= now
  );
  return page ? page.start - page.end + 1 : fallback;
}

export function getSecondaryPageOptions() {
  const mainPageOptions = getMainPageOptions();

  const sortedExactaOdds = data.event.current.sortedExactaOdds;
  const sortedExactaOddsByValue = data.event.current.sortedExactaOddsByValue;

  const sortedBoxedTrifectaOdds = data.event.current.sortedBoxedTrifectaOdds;
  const sortedBoxedTrifectaOddsByValue =
    data.event.current.sortedBoxedTrifectaOddsByValue;
  return {
    ...mainPageOptions,
    data: {
      ...mainPageOptions.data,
      headerVersion: "v2",
      footerVersion: "v2",
      showTagReal: true,
      sortedExactaOdds,
      sortedExactaOddsByValue,
      sortedBoxedTrifectaOdds,
      sortedBoxedTrifectaOddsByValue,
      secondaryDuration: currentPageDuration(pages.SECONDARY, 10),
    },
  };
}


// Contatore dei passaggi sulla pagina trifecta: usato come key, fa ripartire
// le pagine del trio a 8 dalla prima a ogni passaggio.
let trifectaVisit = 0;

export function getTrifectaPageOptions() {
  const trifectaPageV1Options = getTrifectaPageV1Options();
  const racersLayout = applyRacersLayoutOf(data.event.current);
  trifectaVisit += 1;
  // console.warn(trifectaPageV1Options.data);
  return {
    ...trifectaPageV1Options,
    data: {
      ...trifectaPageV1Options.data,
      racersLayout,
      trifectaVisit,
      trifectaDuration: currentPageDuration(
        pages.TRIFECTA,
        (data.statics && data.statics.page_trifecta_duration) || 15
      ),
      headerVersion: "v2",
      footerVersion: "v2",
      showTagReal: true,
    },
  };
}

export function getCountdownPageOptions() {
  return {
    cmd: "go-page",
    page: pages.COUNTDOWN,
    data: {},
  };
}
