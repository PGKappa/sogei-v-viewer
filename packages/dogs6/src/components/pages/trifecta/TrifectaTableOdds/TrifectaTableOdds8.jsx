import React, { useEffect, useState } from "react";

import "./TrifectaTableOdds8.scss";
import RacerNumber from "../../../RacerNumber/RacerNumber.jsx";
import Titlebar from "../../../Titlebar/Titlebar.jsx";

// Trio in ordine a 8 corridori: 336 quote divise in 4 pagine che si alternano
// durante la pagina trifecta: primi arrivati 1-2, 3-4, 5-6 e 7-8.
// Ogni primo arrivato ha 42 combinazioni, in 3 colonne da 14 righe.
const PAGES = 4,
  FIRSTS_PER_PAGE = 2,
  COLUMNS_PER_FIRST = 3,
  ROWS = 14;

// Pagina mostrata (0..PAGES-1): avanza ogni pageDuration / PAGES secondi e
// si ferma sull'ultima. Il componente viene rimontato a ogni passaggio sulla
// pagina trifecta (key), quindi riparte sempre dalla prima.
function useTrifectaPage(pageDuration) {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const stepMs = (Math.max(pageDuration || 0, PAGES) * 1000) / PAGES;
    const id = setInterval(
      () => setPage((p) => Math.min(p + 1, PAGES - 1)),
      stepMs
    );
    return () => clearInterval(id);
  }, [pageDuration]);

  return page;
}

// Come nella grafica a 6: per ogni primo arrivato si evidenziano la quota
// minima e la massima (solo la prima occorrenza di ciascuna).
function highlightsByFirstRacer(sortedTrifectaOdds) {
  const groups = {};
  sortedTrifectaOdds.forEach((item, idx) => {
    const first = item.racers[0];
    const odds = parseFloat(item.odds);
    if (isNaN(odds)) return;
    const g = groups[first];
    if (!g) {
      groups[first] = { min: odds, minIdx: idx, max: odds, maxIdx: idx };
      return;
    }
    if (odds < g.min) {
      g.min = odds;
      g.minIdx = idx;
    }
    if (odds > g.max) {
      g.max = odds;
      g.maxIdx = idx;
    }
  });

  const types = {};
  Object.values(groups).forEach((g) => {
    types[g.maxIdx] = "max";
    types[g.minIdx] = "min";
  });
  return types;
}

const TrifectaTableOdds8 = React.memo(
  ({ dict, sortedTrifectaOdds = [], pageDuration }) => {
    const page = useTrifectaPage(pageDuration);
    const types = highlightsByFirstRacer(sortedTrifectaOdds);
    const headerText =
      (dict && dict.page_odds && dict.page_odds.trifecta_header) || "";

    // Primi arrivati della pagina, nell'ordine in cui compaiono nelle quote.
    const firsts = [];
    sortedTrifectaOdds.forEach((item) => {
      if (firsts.indexOf(item.racers[0]) === -1) firsts.push(item.racers[0]);
    });
    const pageFirsts = firsts.slice(
      page * FIRSTS_PER_PAGE,
      (page + 1) * FIRSTS_PER_PAGE
    );

    const columns = [];
    pageFirsts.forEach((first) => {
      const entries = [];
      sortedTrifectaOdds.forEach((item, idx) => {
        if (item.racers[0] === first) entries.push({ item, idx });
      });
      for (let c = 0; c < COLUMNS_PER_FIRST; c++) {
        columns.push(entries.slice(c * ROWS, (c + 1) * ROWS));
      }
    });

    return (
      <div id="trifecta-table-odds">
        <Titlebar text={headerText} className="trifecta-table-title-bar" />
        <div className="trifecta-table-content">
          <div className={`trifecta-table-content-1 trifecta-page-${page + 1}`}>
            {columns.map((entries, col) => (
              <div className="trifecta-table-column" key={col}>
                {entries.map(({ item, idx }) => (
                  <div
                    className={`trifecta-table-entry ${types[idx] || ""}`}
                    key={idx}
                  >
                    <div className="trifecta-table-num-container">
                      {item.racers.map((racer, racerIdx) => (
                        <RacerNumber num={racer} key={racerIdx} />
                      ))}
                    </div>
                    <div className="trifecta-odds">{item.odds}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);

export default TrifectaTableOdds8;
