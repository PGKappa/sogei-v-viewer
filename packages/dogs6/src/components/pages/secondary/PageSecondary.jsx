import React from "react";
import "./PageSecondary.scss";
import OddsPage from "../OddsPage.jsx";

import ExactaTableOdds from "./ExactaTableOdds/ExactaTableOdds.jsx";
import QuinellaTableOdds from "./QuinellaTableOdds/QuinellaTableOdds.jsx";
import BoxedTrifectaTableOdds from "./BoxedTrifectaTableOdds";
import ExactaTableOdds8 from "./ExactaTableOdds/ExactaTableOdds8.jsx";
import QuinellaTableOdds8 from "./QuinellaTableOdds/QuinellaTableOdds8.jsx";
import BoxedTrifectaTableOdds8 from "./BoxedTrifectaTableOdds/BoxedTrifectaTableOdds8.jsx";

const PageSecondary = ({
  version,
  fineGiorno,
  channel,
  trackName,
  dict,
  latecomersData,
  odds,
  palimpsestId,
  eventId,

  getCountdown,
  lastResultsData,
  startTime,
  isFullMode,
  global,
  headerVersion,
  sortedExactaOdds,
  sortedExactaOddsByValue,

  sortedBoxedTrifectaOdds,
  sortedBoxedTrifectaOddsByValue,

  showTagReal,
  racersLayout,
  secondaryDuration,
}) => {
  // Grafica a 6 o a 8 corridori (vedi options/racers.js).
  const is8 = racersLayout === 8;
  const Exacta = is8 ? ExactaTableOdds8 : ExactaTableOdds;
  const Quinella = is8 ? QuinellaTableOdds8 : QuinellaTableOdds;
  const BoxedTrifecta = is8 ? BoxedTrifectaTableOdds8 : BoxedTrifectaTableOdds;
  // A 8 corridori accoppiata e trio a girare mostrano due metà: ognuna resta
  // per metà della durata della pagina.
  const halfProps = is8 ? { halfMs: (secondaryDuration * 1000) / 2 } : {};

  return (
    <>
        <OddsPage
          showTagReal={showTagReal}
          isFullMode={isFullMode}
          global={global}
          version={version}
          getCountdown={getCountdown}
          palimpsestId={palimpsestId}
          eventId={eventId}
          startTime={startTime}
          channel={channel}
          dict={dict}
          lastResultsData={lastResultsData}
          latecomersData={latecomersData}
          headerVersion={headerVersion}
          trackName={trackName}
        >
          <Exacta
            dict={dict}
            sortedExactaOdds={sortedExactaOdds}
            sortedExactaOddsByValue={sortedExactaOddsByValue}
            {...halfProps}
          />
          <Quinella odds={odds.quinella} dict={dict} />
          <BoxedTrifecta
            dict={dict}
            sortedBoxedTrifectaOdds={sortedBoxedTrifectaOdds}
            sortedBoxedTrifectaOddsByValue={sortedBoxedTrifectaOddsByValue}
            {...halfProps}
          />
        </OddsPage>
    </>
  );
};
//

export default PageSecondary;
