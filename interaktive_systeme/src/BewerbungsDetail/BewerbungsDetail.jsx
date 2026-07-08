import { useEffect, useState } from "react";
import ModulBrowser from "./components/ModulBrowser/ModulBrowser";
import BewerbungsListe from "./components/BewerbungsListe/BewerbungsListe";
import SpeichernButton from "./components/SpeichernButton/SpeichernButton";
import TabNavigation from "./components/TabNavigation/TabNavigation";
import { mockModules } from "./data/mockModules";
import useFavoriten from "./hooks/useFavoriten";
import styles from "./BewerbungsDetail.module.css";
import { useNavigate, useLocation } from "react-router-dom";

function BewerbungsDetail({
  bewerbungen,
  onHinzufuegen,
  onAktualisieren,
  onLoeschen,
  onVerschieben,
  vertiefungen,
}) {

  const navigate = useNavigate();
  const location = useLocation();

  const { favoritenIds, favoritWechseln } = useFavoriten([
    "software-architektur",
  ]);

  const tabs = vertiefungen
    .filter((vertiefung) => vertiefung.status === "offen")
    .map((vertiefung) => ({
      id: vertiefung.id,
      label: vertiefung.name,
    }));

  const [aktiverBereich, setAktiverBereich] = useState(
    location.state?.bereich || tabs[0]?.id
  );

  const [motivationswarnungAnzeigen, setMotivationswarnungAnzeigen] =
    useState(false);

  useEffect(() => {
    const fokusBewerbungId = location.state?.fokusBewerbungId;

    if (!fokusBewerbungId) {
      return;
    }

    const element = document.getElementById(
      `motivationsschreiben-${fokusBewerbungId}`
    );

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      element.focus();
    }
  }, [location.state]);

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
        bewerbung.vertiefung === aktiverBereich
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
    vertiefung: aktiverBereich,
    prioritaet: naechstePrioritaet,
    motivationsschreiben: "",
    gruppenwunsch: "",
    status: "entwurf",
  };

  onHinzufuegen(neueBewerbung);
}

  function bewerbungsFeldAendern(
  bewerbungId,
  feldName,
  neuerWert
){
  onAktualisieren(
    bewerbungId,
    feldName,
    neuerWert
  );
}

  function bewerbungZurueckziehen(bewerbungId){

 const bestaetigt = window.confirm(
   "Möchtest du diese Bewerbung wirklich zurückziehen?"
 );

 if(!bestaetigt){
   return;
 }

 onLoeschen(bewerbungId);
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

    const aktuellerBereich = aktuelleBewerbung.vertiefung;

    // Nur Bewerbungen aus demselben Tab
    const bewerbungenImBereich =
      vorherigeBewerbungen
        .filter(
          (bewerbung) =>
            bewerbung.vertiefung === aktuellerBereich
        )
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
      sichtbareBewerbungen.filter(
        (bewerbung) =>
          bewerbung.motivationsschreiben.trim() === ""
      );

    setMotivationswarnungAnzeigen(
      unvollstaendigeBewerbungen.length > 0
    );

    window.alert(
      "Die Bewerbungen wurden gespeichert."
    );
  }
   

  const sichtbareModule = mockModules.filter(
   (modul) => modul.bereich?.includes(aktiverBereich)
  );

const sichtbareBewerbungen = bewerbungen.filter(
  (bewerbung) => bewerbung.vertiefung === aktiverBereich
);
  

  function tabWechseln(tabId) {
    if (tabId === aktiverBereich) {
      navigate("/Overview");
      return;
    }

    setMotivationswarnungAnzeigen(false);
    setAktiverBereich(tabId);
  }

  const unvollstaendigeSichtbareBewerbungen =
    sichtbareBewerbungen.filter(
      (bewerbung) =>
        bewerbung.motivationsschreiben.trim() === ""
    );

  const aktuellerBereichName =
    tabs.find((tab) => tab.id === aktiverBereich)?.label ||
    "";

  return (
    <main className={styles.page}>
      <button
        type="button"
        className={styles.zurueckButton}
        onClick={() => navigate("/Overview")}
      >
        ‹ Zurück zur Übersicht
      </button>

      <h1>Meine Wahlangebote</h1>

      <TabNavigation
        tabs={tabs}
        aktiverBereich={aktiverBereich}
        onTabWechsel={tabWechseln}
      />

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

            {motivationswarnungAnzeigen &&
              unvollstaendigeSichtbareBewerbungen.length >
                0 && (
                <p className={styles.motivationswarnung}>
                  Achtung, ein oder mehrere
                  Motivationsschreiben fehlen noch.
                </p>
              )}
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
            bewerbungen={bewerbungen}
            vertiefungen={vertiefungen}
            aktuellerBereich={aktiverBereich}
            onToggleFavorit={favoritWechseln}
            onBewerben={bewerbungStarten}
            onVerschieben={onVerschieben}
            alleModuleUeberschrift={`Alle Module die für ${aktuellerBereichName} möglich sind (inkl. bereits beworbenen)`}
          />
        </section>
      </div>
    </main>
  );
}

export default BewerbungsDetail;