import React from "react";

import "./BoxedTrifectaTableOdds8.scss";
import RacerNumber from "../../../RacerNumber/RacerNumber.jsx";
import Titlebar from "../../../Titlebar/Titlebar.jsx";
import useAlternatingHalf from "../useAlternatingHalf";

// Trio a girare a 8 corridori: 56 quote, 7 colonne x 4 righe per metà, le due
// metà si alternano ogni 5 secondi.
const COLUMNS = 7,
  ROWS = 4;

const BoxedTrifectaTableOdds8 = ({
  dict,
  sortedBoxedTrifectaOdds = [],
  sortedBoxedTrifectaOddsByValue = [],
  halfMs,
}) => {
  const minOdds = sortedBoxedTrifectaOddsByValue[0],
    maxOdds = sortedBoxedTrifectaOddsByValue[sortedBoxedTrifectaOddsByValue.length - 1];

  const half = useAlternatingHalf(halfMs);
  const offset = half * COLUMNS * ROWS;
  const headerText = (dict && dict.page_odds && dict.page_odds.boxedtrifecta_header) || "";

  return (
    <section id="boxedtrifecta-table-odds">
      <Titlebar text={headerText} className="boxedtrifecta-table-title-bar" />
      <div className="boxedtrifecta-table-content">
        <div className={"boxedtrifecta-table-content-" + (half + 1)}>
          {Array.from({ length: COLUMNS }, (_, col) => (
            <div className="boxedtrifecta-table-column" key={col}>
              {Array.from({ length: ROWS }, (_, row) => {
                const data = sortedBoxedTrifectaOdds[offset + col * ROWS + row];
                let type = "";
                if (data) {
                  if (minOdds === data.odds) {
                    type = "min";
                  } else if (maxOdds === data.odds) {
                    type = "max";
                  }
                }
                return (
                  <div className={`boxedtrifecta-table-entry ${type}`} key={row}>
                    <div className="boxedtrifecta-table-num-container">
                      {((data && data.racers) || []).map((racer, racerIdx) => (
                        <RacerNumber num={racer} key={racerIdx} />
                      ))}
                    </div>
                    <div className="boxedtrifecta-table-odds">{data && data.odds}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoxedTrifectaTableOdds8;
