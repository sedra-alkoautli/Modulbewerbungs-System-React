import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Start from "./pages/Start";
import NewModule from "./pages/NewModule";
import ErstellteModule from "./pages/ErstellteModule";
import Bewerbungen from "./pages/Bewerbungen";
import StartStudierende from "./pages_studieren/StartStudierende"
import StartSeite from "./StartSeite"; 
import Overview from './pages_studieren/Overview/Overview';
import { AngeboteProvider } from './pages_studieren/contexts/angeboteContexts';
import BewerbungsDetail from "./BewerbungsDetail/BewerbungsDetail";
import { mockBewerbungen } from "./BewerbungsDetail/data/mockBewerbungen.js";
import { mockVertiefungen } from "./BewerbungsDetail/data/mockVertiefungen.js";
import "./App.css";

function App() {
  const [bewerbungen, setBewerbungen] =
    useState(mockBewerbungen);

  const [vertiefungen, setVertiefungen] =
    useState(mockVertiefungen);


  function bewerbungAktualisieren(
    id,
    feld,
    wert
  ) {
    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.map((bewerbung) =>
        bewerbung.id === id
          ? {
              ...bewerbung,
              [feld]: wert,
            }
          : bewerbung
      )
    );
  }



  function bewerbungLoeschen(id) {
    setBewerbungen((alteBewerbungen) => {
      const geloeschteBewerbung = alteBewerbungen.find(
        (bewerbung) => bewerbung.id === id
      );

      if (!geloeschteBewerbung) {
        return alteBewerbungen;
      }

      const verbleibendeImBereich = alteBewerbungen
        .filter(
          (bewerbung) =>
            bewerbung.vertiefung ===
              geloeschteBewerbung.vertiefung &&
            bewerbung.id !== id
        )
        .sort((a, b) => a.prioritaet - b.prioritaet);

      const neuePrioritaeten = new Map();

      verbleibendeImBereich.forEach((bewerbung, index) => {
        neuePrioritaeten.set(bewerbung.id, index + 1);
      });

      return alteBewerbungen
        .filter((bewerbung) => bewerbung.id !== id)
        .map((bewerbung) =>
          neuePrioritaeten.has(bewerbung.id)
            ? {
                ...bewerbung,
                prioritaet: neuePrioritaeten.get(
                  bewerbung.id
                ),
              }
            : bewerbung
        );
    });
  }
  function bewerbungHinzufuegen(neueBewerbung){
  setBewerbungen(
    (alte) => [
      ...alte,
      neueBewerbung
    ]
  );
}

  function bewerbungPrioritaetAendern(bewerbungId, richtung) {
    setBewerbungen((vorherigeBewerbungen) => {
      const aktuelleBewerbung = vorherigeBewerbungen.find(
        (bewerbung) => bewerbung.id === bewerbungId
      );

      if (!aktuelleBewerbung) {
        return vorherigeBewerbungen;
      }

      const bewerbungenImBereich = vorherigeBewerbungen
        .filter(
          (bewerbung) =>
            bewerbung.vertiefung === aktuelleBewerbung.vertiefung
        )
        .sort((a, b) => a.prioritaet - b.prioritaet);

      const aktuellerIndex = bewerbungenImBereich.findIndex(
        (bewerbung) => bewerbung.id === bewerbungId
      );

      const zielIndex =
        richtung === "hoch"
          ? aktuellerIndex - 1
          : aktuellerIndex + 1;

      if (
        aktuellerIndex === -1 ||
        zielIndex < 0 ||
        zielIndex >= bewerbungenImBereich.length
      ) {
        return vorherigeBewerbungen;
      }

      [
        bewerbungenImBereich[aktuellerIndex],
        bewerbungenImBereich[zielIndex],
      ] = [
        bewerbungenImBereich[zielIndex],
        bewerbungenImBereich[aktuellerIndex],
      ];

      const neuePrioritaeten = new Map();

      bewerbungenImBereich.forEach((bewerbung, index) => {
        neuePrioritaeten.set(bewerbung.id, index + 1);
      });

      return vorherigeBewerbungen.map((bewerbung) =>
        neuePrioritaeten.has(bewerbung.id)
          ? {
              ...bewerbung,
              prioritaet: neuePrioritaeten.get(bewerbung.id),
            }
          : bewerbung
      );
    });
  }

  function bewerbungVerschieben(bewerbungId, neuerBereich) {
    setBewerbungen((alteBewerbungen) => {
      const verschobeneBewerbung = alteBewerbungen.find(
        (bewerbung) => bewerbung.id === bewerbungId
      );

      if (!verschobeneBewerbung) {
        return alteBewerbungen;
      }

      const alterBereich = verschobeneBewerbung.vertiefung;

      // Lücke im alten Bereich schließen
      const bewerbungenImAltenBereich = alteBewerbungen
        .filter(
          (bewerbung) =>
            bewerbung.vertiefung === alterBereich &&
            bewerbung.id !== bewerbungId
        )
        .sort((a, b) => a.prioritaet - b.prioritaet);

      const neuePrioritaetenAlterBereich = new Map();

      bewerbungenImAltenBereich.forEach((bewerbung, index) => {
        neuePrioritaetenAlterBereich.set(
          bewerbung.id,
          index + 1
        );
      });

      // Neue Priorität am Ende des Zielbereichs vergeben
      const bewerbungenImNeuenBereich = alteBewerbungen.filter(
        (bewerbung) =>
          bewerbung.vertiefung === neuerBereich &&
          bewerbung.id !== bewerbungId
      );

      const naechstePrioritaet =
        Math.max(
          0,
          ...bewerbungenImNeuenBereich.map(
            (bewerbung) => bewerbung.prioritaet
          )
        ) + 1;

      return alteBewerbungen.map((bewerbung) => {
        if (bewerbung.id === bewerbungId) {
          return {
            ...bewerbung,
            vertiefung: neuerBereich,
            prioritaet: naechstePrioritaet,
          };
        }

        if (neuePrioritaetenAlterBereich.has(bewerbung.id)) {
          return {
            ...bewerbung,
            prioritaet: neuePrioritaetenAlterBereich.get(
              bewerbung.id
            ),
          };
        }

        return bewerbung;
      });
    });
  }

  function bereichSpaeterVerschieben(bereichId) {
    setVertiefungen((alteVertiefungen) =>
      alteVertiefungen.map((vertiefung) =>
        vertiefung.id === bereichId
          ? { ...vertiefung, status: "spaeter" }
          : vertiefung
      )
    );

    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.filter(
        (bewerbung) => bewerbung.vertiefung !== bereichId
      )
    );
  }

  function bereichReaktivieren(bereichId) {
    setVertiefungen((alteVertiefungen) =>
      alteVertiefungen.map((vertiefung) =>
        vertiefung.id === bereichId
          ? { ...vertiefung, status: "offen" }
          : vertiefung
      )
    );
  }

  function bereichAlsBestandenMarkieren(bereichId) {
    setVertiefungen((alteVertiefungen) =>
      alteVertiefungen.map((vertiefung) =>
        vertiefung.id === bereichId
          ? { ...vertiefung, status: "bestanden" }
          : vertiefung
      )
    );
  }

  function bereichAlsNichtBestandenMarkieren(bereichId) {
    setVertiefungen((alteVertiefungen) =>
      alteVertiefungen.map((vertiefung) =>
        vertiefung.id === bereichId
          ? { ...vertiefung, status: "spaeter" }
          : vertiefung
      )
    );
  }

  // Nimmt eine Bewerbung an und lehnt automatisch alle anderen
  // Bewerbungen der/des Studierenden ab (vereinfachte Demo-Logik).
  function bewerbungAnnehmen(bewerbungId) {
    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.map((bewerbung) =>
        bewerbung.id === bewerbungId
          ? { ...bewerbung, status: "angenommen" }
          : { ...bewerbung, status: "abgelehnt" }
      )
    );
  }

  function bewerbungAnnahmeZuruecknehmen(bewerbungId) {
    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.map((bewerbung) =>
        bewerbung.id === bewerbungId
          ? { ...bewerbung, status: "entwurf" }
          : bewerbung
      )
    );
  }

  return (
    <BrowserRouter>
      <AngeboteProvider>
        <Routes>
          <Route path="/" element={<StartSeite />} />
          <Route path="/StartStudierende" element={<StartStudierende />} />
          <Route path="/Start" element={<Start />} />
          <Route path="/Overview"
          element={
            <Overview
              bewerbungen={bewerbungen}
              onPrioritaetAendern={bewerbungPrioritaetAendern}
              vertiefungen={vertiefungen}
              onBereichSpaeterVerschieben={bereichSpaeterVerschieben}
              onBereichReaktivieren={bereichReaktivieren}
              onBereichAlsBestandenMarkieren={
                bereichAlsBestandenMarkieren
              }
              onBereichAlsNichtBestandenMarkieren={
                bereichAlsNichtBestandenMarkieren
              }
            />
          }
          />
          <Route path="/newModule" element={<NewModule />} />
          <Route path="/newModule/:id" element={<NewModule />} />
          <Route path="/erstellteModule" element={<ErstellteModule />} />
          <Route
            path="/bewerbungen/:id"
            element={
              <Bewerbungen
                bewerbungen={bewerbungen}
                onAnnehmen={bewerbungAnnehmen}
                onAnnahmeZuruecknehmen={
                  bewerbungAnnahmeZuruecknehmen
                }
              />
            }
          />
          <Route path="/BewerbungsDetail"
          element={
          <BewerbungsDetail
            bewerbungen={bewerbungen}
            onHinzufuegen={bewerbungHinzufuegen}
            onAktualisieren={bewerbungAktualisieren}
            onLoeschen={bewerbungLoeschen}
            onVerschieben={bewerbungVerschieben}
            onPrioritaetAendern={bewerbungPrioritaetAendern}
            vertiefungen={vertiefungen}
          />
          }
          />
              
        </Routes>
      </AngeboteProvider>
    </BrowserRouter>
  );

}

export default App;