import React from "react";
import "./TrifectaPage.scss";
import OddsPage from "../OddsPage.jsx";
import TrifectaTable from "./TrifectaTableOdds/TrifectaTableOdds.jsx";
import TrifectaTable8 from "./TrifectaTableOdds/TrifectaTableOdds8.jsx";

const TrifectaPage = React.memo(
  ({
    version,
    channel,
    fineGiorno,
    trackName,
    dict,
    lastResultsData,
    latecomersData,
    odds,
    startTime,
    palimpsestId,
    eventId,

    sortedTrifectaOdds,
    sortedTrifectaOddsByValue,

    getCountdown,
    isFullMode,
    global,
    headerVersion,
    showTagReal,
    racersLayout,
    trifectaVisit,
    trifectaDuration,
  }) => {
    // Grafica a 6 o a 8 corridori (vedi options/racers.js).
    const Trifecta = racersLayout === 8 ? TrifectaTable8 : TrifectaTable;
    return (
      <>
        
          <OddsPage
            version={version}
            showTagReal={showTagReal}
            global={global}
            isFullMode={isFullMode}
            palimpsestId={palimpsestId}
            eventId={eventId}
            startTime={startTime}
            getCountdown={getCountdown}
            channel={channel}
            dict={dict}
            lastResultsData={lastResultsData}
            latecomersData={latecomersData}
            headerVersion={headerVersion}
            trackName={trackName}
          >
            <Trifecta
              key={racersLayout === 8 ? trifectaVisit : undefined}
              pageDuration={trifectaDuration}
              dict={dict}
              odds={odds}
              sortedTrifectaOdds={sortedTrifectaOdds}
              sortedTrifectaOddsByValue={sortedTrifectaOddsByValue}
            />
          </OddsPage>
        
      </>
    );
  }
);

export default TrifectaPage;
