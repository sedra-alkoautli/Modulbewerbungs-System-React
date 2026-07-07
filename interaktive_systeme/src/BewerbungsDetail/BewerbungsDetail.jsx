import { useState } from "react";

import ModulBrowser from "./components/ModulBrowser/ModulBrowser";
import BewerbungsListe from "./components/BewerbungsListe/BewerbungsListe";
import SpeichernButton from "./components/SpeichernButton/SpeichernButton";
import TabNavigation from "./components/TabNavigation/TabNavigation";
import { mockModules } from "./data/mockModules";
import { mockBewerbungen } from "./data/mockBewerbungen";

import useFavoriten from "./hooks/useFavoriten";
import styles from "./BewerbungsDetail.module.css";

import { useNavigate } from "react-router-dom";

import OffeneModule from "./components/OffeneModule";

function BewerbungsDetail() {

  const navigate = useNavigate();
  
  const { favoritenIds, favoritWechseln } = useFavoriten([
    "software-architektur",
  ]);

  const [aktiverBereich, setAktiverBereich] =
  useState("vertiefungA");

  const [bewerbungen, setBewerbungen] = useState(() => {
    try {
      const gespeicherteBewerbungen =
        localStorage.getItem("bewerbungen");

      if (gespeicherteBewerbungen) {
        return JSON.parse(gespeicherteBewerbungen);
      }
    } catch (fehler) {
      console.error(
        "Gespeicherte Bewerbungen konnten nicht geladen werden:",
        fehler
      );
    }

    return mockBewerbungen;
  });

  function bereichDerBewerbung(bewerbung) {
    const modul = mockModules.find(
      (einModul) =>
        einModul.id === bewerbung.modulId
    );

    return modul?.bereich;
  }

  function bewerbungStarten(modul) {
  const bereitsBeworben = bewerbungen.some(
    (bewerbung) =>
      bewerbung.modulId === modul.id
  );

  if (bereitsBeworben) {
    window.alert(
      "Für dieses Modul existiert bereits eine Bewerbung."
    );
    return;
  }

  const bewerbungenImBereich =
    bewerbungen.filter(
      (bewerbung) =>
        bereichDerBewerbung(bewerbung) ===
        modul.bereich
    );

  const naechstePrioritaet =
    Math.max(
      0,
      ...bewerbungenImBereich.map(
        (bewerbung) =>
          bewerbung.prioritaet
      )
    ) + 1;

  const neueBewerbung = {
    id: `bewerbung-${modul.id}-${Date.now()}`,
    modulId: modul.id,
    prioritaet: naechstePrioritaet,
    motivationsschreiben: "",
    gruppenwunsch: "",
    status: "entwurf",
  };

  setBewerbungen((vorherigeBewerbungen) => [
    ...vorherigeBewerbungen,
    neueBewerbung,
  ]);
}

  function bewerbungsFeldAendern(
    bewerbungId,
    feldName,
    neuerWert
  ) {
    setBewerbungen((vorherigeBewerbungen) =>
      vorherigeBewerbungen.map((bewerbung) =>
        bewerbung.id === bewerbungId
          ? {
              ...bewerbung,
              [feldName]: neuerWert,
            }
          : bewerbung
      )
    );
  }

  function bewerbungZurueckziehen(bewerbungId) {
    const bestaetigt = window.confirm(
      "Möchtest du diese Bewerbung wirklich zurückziehen?"
    );

    if (!bestaetigt) {
      return;
    }

    setBewerbungen((vorherigeBewerbungen) => {
      const verbleibendeBewerbungen =
        vorherigeBewerbungen.filter(
          (bewerbung) =>
            bewerbung.id !== bewerbungId
        );

      return verbleibendeBewerbungen
        .sort(
          (bewerbungA, bewerbungB) =>
            bewerbungA.prioritaet -
            bewerbungB.prioritaet
        )
        .map((bewerbung, index) => ({
          ...bewerbung,
          prioritaet: index + 1,
        }));
    });
  }

    function bewerbungsPrioritaetAendern(
      bewerbungId,
      richtung
    ) {
  setBewerbungen((vorherigeBewerbungen) => {
    const aktuelleBewerbung =
      vorherigeBewerbungen.find(
        (bewerbung) => bewerbung.id === bewerbungId
      );

    if (!aktuelleBewerbung) {
      return vorherigeBewerbungen;
    }

    const aktuellesModul = mockModules.find(
      (modul) =>
        modul.id === aktuelleBewerbung.modulId
    );

    if (!aktuellesModul) {
      return vorherigeBewerbungen;
    }

    const aktuellerBereich = aktuellesModul.bereich;

    // Nur Bewerbungen aus demselben Tab
    const bewerbungenImBereich =
      vorherigeBewerbungen
        .filter((bewerbung) => {
          const modul = mockModules.find(
            (einModul) =>
              einModul.id === bewerbung.modulId
          );

          return modul?.bereich === aktuellerBereich;
        })
        .sort(
          (bewerbungA, bewerbungB) =>
            bewerbungA.prioritaet -
            bewerbungB.prioritaet
        );

    const aktuellerIndex =
      bewerbungenImBereich.findIndex(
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

    // Plätze tauschen
    [
      bewerbungenImBereich[aktuellerIndex],
      bewerbungenImBereich[zielIndex],
    ] = [
      bewerbungenImBereich[zielIndex],
      bewerbungenImBereich[aktuellerIndex],
    ];

    // Innerhalb dieses Tabs wieder 1, 2, 3 ... vergeben
    const neuePrioritaeten = new Map();

    bewerbungenImBereich.forEach(
      (bewerbung, index) => {
        neuePrioritaeten.set(
          bewerbung.id,
          index + 1
        );
      }
    );

    return vorherigeBewerbungen.map(
      (bewerbung) => {
        if (!neuePrioritaeten.has(bewerbung.id)) {
          return bewerbung;
        }

        return {
          ...bewerbung,
          prioritaet:
            neuePrioritaeten.get(bewerbung.id),
        };
      }
    );
  });
}

  function bewerbungenSpeichern() {
    const unvollstaendigeBewerbungen =
      bewerbungen.filter(
        (bewerbung) =>
          bewerbung.motivationsschreiben.trim() === ""
      );

    if (unvollstaendigeBewerbungen.length > 0) {
      window.alert(
        "Bitte fülle bei allen Bewerbungen das Motivationsschreiben aus."
      );
      return;
    }

    localStorage.setItem(
      "bewerbungen",
      JSON.stringify(bewerbungen)
    );

    window.alert(
      "Die Bewerbungen wurden gespeichert."
    );
  }
   

  const sichtbareModule = mockModules.filter(
   (modul) => modul.bereich === aktiverBereich
  );

const sichtbareBewerbungen = bewerbungen.filter(
  (bewerbung) => {
    const zugehoerigesModul = mockModules.find(
      (modul) => modul.id === bewerbung.modulId
    );

    return (
      zugehoerigesModul?.bereich === aktiverBereich
    );
  }
);  
  

const beworbeneModulIds = bewerbungen.map(
  (bewerbung) => bewerbung.modulId
);

  return (
    <main className={styles.page}>
      <h1>Meine Wahlangebote</h1>

      <TabNavigation
        aktiverBereich={aktiverBereich}
        onTabWechsel={setAktiverBereich}
      />

      {aktiverBereich === "offeneModule" ? (
        <OffeneModule />
      ) : (

      <div className={styles.inhalt}>
        <section className={styles.linkeSpalte}>
          {sichtbareBewerbungen.length > 0 ? (
  <>
          <BewerbungsListe
            bewerbungen={sichtbareBewerbungen}
            module={mockModules}
            onFeldAendern={bewerbungsFeldAendern}
            onZurueckziehen={bewerbungZurueckziehen}
            onPrioritaetAendern={
              bewerbungsPrioritaetAendern
            }
          />

          <div className={styles.speichernBereich}>
            <SpeichernButton
              onSpeichern={bewerbungenSpeichern}
            />
          </div>
        </>
      ) : (
        <div className={styles.leereBewerbungen}>
          <h2>Noch kein Modul ausgewählt</h2>

          <p>
            Wähle rechts ein Modul aus, um deine Bewerbung zu beginnen.
          </p>
        </div>
      )}
        </section>

        <section className={styles.rechteSpalte}>
          <ModulBrowser
            module={sichtbareModule}
            favoritenIds={favoritenIds}
            beworbeneModulIds={beworbeneModulIds}
            onToggleFavorit={favoritWechseln}
            onBewerben={bewerbungStarten}
          />
        </section>
      </div>
      )}
            <button onClick={() => navigate("/Overview")}>
                Zurück
            </button>
          
    </main>
    
  );
}

export default BewerbungsDetail;