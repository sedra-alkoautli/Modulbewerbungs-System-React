import { useEffect, useState } from "react";
import ModulBrowser from "./components/ModulBrowser/ModulBrowser";
import BewerbungsListe from "./components/BewerbungsListe/BewerbungsListe";
import SpeichernButton from "./components/SpeichernButton/SpeichernButton";
import TabNavigation from "./components/TabNavigation/TabNavigation";
import { mockModules } from "./data/mockModules";
import { convertCreatedModulesToBrowserModules } from "../utils/convertCreatedModuleToBrowserModule";
import useFavoriten from "./hooks/useFavoriten";
import styles from "./BewerbungsDetail.module.css";
import { useNavigate, useLocation } from "react-router-dom";

function BewerbungsDetail({
  bewerbungen,
  onHinzufuegen,
  onAktualisieren,
  onLoeschen,
  onVerschieben,
  onPrioritaetAendern,
  vertiefungen,
}) {

  const navigate = useNavigate();
  const location = useLocation();

  const { favoritenIds, favoritWechseln } = useFavoriten([
    "software-architektur",
  ]);

  const erstellteModule = JSON.parse(
    localStorage.getItem("modules") || "[]"
  );

  const alleModule = [
    ...mockModules,
    ...convertCreatedModulesToBrowserModules(erstellteModule),
  ];

  const bewerbungsphase =
    localStorage.getItem("bewerbungsphase") || "vor";

  const gesperrt = bewerbungsphase !== "laufend";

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
  if (gesperrt) {
    window.alert(
      bewerbungsphase === "vor"
        ? "Die Bewerbungsphase hat noch nicht begonnen. Bewerbungen sind aktuell nicht möglich."
        : "Die Bewerbungsphase wurde beendet. Es sind keine Änderungen an den Bewerbungen mehr möglich."
    );
    return;
  }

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
    agbAkzeptiert: false,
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

  function bewerbungIstUnvollstaendig(bewerbung) {
    const modul = alleModule.find(
      (einModul) => einModul.id === bewerbung.modulId
    );

    const erfordertMotivationsschreiben =
      modul?.benoetigtMotivationsschreiben ?? true;

    const motivationsschreibenFehlt =
      erfordertMotivationsschreiben &&
      bewerbung.motivationsschreiben.trim() === "";

    const agbFehlt =
      Boolean(modul?.agbAktiv) && !bewerbung.agbAkzeptiert;

    return motivationsschreibenFehlt || agbFehlt;
  }

  function bewerbungenSpeichern() {
    const unvollstaendigeBewerbungen =
      sichtbareBewerbungen.filter(bewerbungIstUnvollstaendig);

    setMotivationswarnungAnzeigen(
      unvollstaendigeBewerbungen.length > 0
    );

    window.alert(
      "Die Bewerbungen wurden gespeichert."
    );
  }
   

  const sichtbareModule = alleModule.filter(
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
    sichtbareBewerbungen.filter(bewerbungIstUnvollstaendig);

  const aktuellerBereichName =
    tabs.find((tab) => tab.id === aktiverBereich)?.label ||
    "";

  const phasenHinweis =
    bewerbungsphase === "vor"
      ? "Die Bewerbungsphase hat noch nicht begonnen. Es sind aktuell keine Bewerbungen möglich."
      : bewerbungsphase === "nach"
        ? "Die Bewerbungsphase wurde beendet, es findet nun die Zuteilungsphase statt. Es sind keine Änderungen an den Bewerbungen mehr möglich."
        : null;

  return (
    <main className={styles.page}>
      <div className={styles.kopfzeile}>
        <button
          type="button"
          className={styles.zurueckButton}
          onClick={() => navigate("/Overview")}
        >
          ‹ Zurück zur Übersicht
        </button>

        {phasenHinweis && (
          <div className={styles.phasenHinweis}>
            {phasenHinweis}
          </div>
        )}
      </div>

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
            module={alleModule}
            gesperrt={gesperrt}
            onFeldAendern={bewerbungsFeldAendern}
            onZurueckziehen={bewerbungZurueckziehen}
            onPrioritaetAendern={
              onPrioritaetAendern
            }
          />

          <div className={styles.speichernBereich}>
            <SpeichernButton
              gesperrt={gesperrt}
              onSpeichern={bewerbungenSpeichern}
            />

            {motivationswarnungAnzeigen &&
              unvollstaendigeSichtbareBewerbungen.length >
                0 && (
                <p className={styles.motivationswarnung}>
                  Achtung, bei ein oder mehreren Bewerbungen
                  fehlt noch das Motivationsschreiben oder die
                  Zustimmung zu den Bedingungen.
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