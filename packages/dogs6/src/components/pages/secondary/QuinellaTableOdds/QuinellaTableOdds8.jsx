import React from "react";

import "./QuinellaTableOdds8.scss";
import RacerNumber from "../../../RacerNumber/RacerNumber.jsx";
import Titlebar from "../../../Titlebar/Titlebar.jsx";

// Accoppiata a girare a 8 corridori: 28 quote in 7 colonne x 4 righe.
const COLUMNS = 7,
  ROWS = 4;

const QuinellaTableOdds8 = ({ dict, odds = {} }) => {
  const sortedQuinellaOdds = [];
  Object.keys(odds).forEach((first) => {
    Object.keys(odds[first]).forEach((second) => {
      sortedQuinellaOdds.push({ racers: [first, second], odds: odds[first][second] });
    });
  });

  const byValue = sortedQuinellaOdds.map((x) => x.odds).sort((a, b) => a - b);
  const quinellaMinOdds = byValue[0],
    quinellaMaxOdds = byValue[byValue.length - 1];

  const headerText = (dict && dict.page_odds && dict.page_odds.quinella_header) || "";

  return (
    <div id="quinella-table-odds">
      <Titlebar text={headerText} className="quinella-table-title-bar" />
      <div className="quinella-table-content">
        {Array.from({ length: COLUMNS }, (_, col) => (
          <div className="quinella-table-column" key={col}>
            {Array.from({ length: ROWS }, (_, row) => {
              const data = sortedQuinellaOdds[col * ROWS + row];
              let type = "";
              if (data) {
                if (quinellaMinOdds === data.odds) {
                  type = "min";
                } else if (quinellaMaxOdds === data.odds) {
                  type = "max";
                }
              }
              return (
                <div className={`quinella-table-entry ${type}`} key={row}>
                  <div className="quinella-table-num-container">
                    {((data && data.racers) || []).map((racer, racerIdx) => (
                      <RacerNumber num={racer} key={racerIdx} />
                    ))}
                  </div>
                  <div className="quinella-table-odds">{data && data.odds}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuinellaTableOdds8;
