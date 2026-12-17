import React from "react";

import "./ExactaTableOdds8.scss";
import RacerNumber from "../../../RacerNumber/RacerNumber.jsx";
import Titlebar from "../../../Titlebar/Titlebar.jsx";
import useAlternatingHalf from "../useAlternatingHalf";

// Accoppiata in ordine a 8 corridori: 56 quote, 7 colonne x 4 righe per
// metà, le due metà si alternano ogni 5 secondi.
const COLUMNS = 7,
  ROWS = 4;

const ExactaTableOdds8 = ({ dict, sortedExactaOdds = [], sortedExactaOddsByValue = [], halfMs }) => {
  const exactaMinOdds = sortedExactaOddsByValue[0],
    exactaMaxOdds = sortedExactaOddsByValue[sortedExactaOddsByValue.length - 1];

  const half = useAlternatingHalf(halfMs);
  const offset = half * COLUMNS * ROWS;
  const headerText = (dict && dict.page_odds && dict.page_odds.exacta_header) || "";

  return (
    <section id="exacta-table-odds">
      <Titlebar text={headerText} className="exacta-table-title-bar" />
      <div className="content">
        <div className={"exacta-table-content-" + (half + 1)}>
          {Array.from({ length: COLUMNS }, (_, col) => (
            <div className="exacta-table-column" key={col}>
              {Array.from({ length: ROWS }, (_, row) => {
                const data = sortedExactaOdds[offset + col * ROWS + row];
                let type = "";
                if (data) {
                  if (exactaMinOdds === data.odds) {
                    type = "min";
                  } else if (exactaMaxOdds === data.odds) {
                    type = "max";
                  }
                }
                return (
                  <div className={`exacta-table-entry ${type}`} key={row}>
                    <div className="exacta-table-num-container">
                      {((data && data.racers) || []).map((racer, racerIdx) => (
                        <RacerNumber num={racer} key={racerIdx} />
                      ))}
                    </div>
                    <div className="exacta-table-odds">{data && data.odds}</div>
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

export default ExactaTableOdds8;
