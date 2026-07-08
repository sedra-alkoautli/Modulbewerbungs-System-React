import Bewerbungsmatrix from "./Bewerbungsmatrix";
import ModulBrowser from "../../BewerbungsDetail/components/ModulBrowser/ModulBrowser";
import { mockModules } from "../../BewerbungsDetail/data/mockModules.js";
import { convertCreatedModulesToBrowserModules } from "../../utils/convertCreatedModuleToBrowserModule";
import useFavoriten from "../../BewerbungsDetail/hooks/useFavoriten";
import "./Bewerbungsdashboard.css";

function Bewerbungsdashboard({
  bewerbungen,
  onHinzufuegen,
  onPrioritaetAendern,
  vertiefungen,
  onBereichSpaeterVerschieben,
  onBereichReaktivieren,
  onBereichAlsBestandenMarkieren,
  onBereichAlsNichtBestandenMarkieren,
}) {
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

  function bewerbungStarten(modul) {
    const bereitsBeworben = bewerbungen.some(
      (bewerbung) => bewerbung.modulId === modul.id
    );

    if (bereitsBeworben) {
      window.alert(
        "Für dieses Modul existiert bereits eine Bewerbung."
      );
      return;
    }

    const passenderBereich = modul.bereich?.find((bereichId) =>
      vertiefungen.some(
        (vertiefung) =>
          vertiefung.id === bereichId &&
          vertiefung.status === "offen"
      )
    );

    // Fällt kein definierter Bereich mit einem offenen Bereich
    // zusammen (z.B. bei über /newModule erstellten Modulen ohne
    // passende Zuordnung), auf den ersten offenen Bereich ausweichen,
    // damit sich trotzdem beworben werden kann.
    const zielBereich =
      passenderBereich ??
      vertiefungen.find((vertiefung) => vertiefung.status === "offen")?.id;

    if (!zielBereich) {
      window.alert(
        "Für dieses Modul ist aktuell kein offener Bereich verfügbar."
      );
      return;
    }

    const bewerbungenImBereich = bewerbungen.filter(
      (bewerbung) => bewerbung.vertiefung === zielBereich
    );

    const naechstePrioritaet =
      Math.max(
        0,
        ...bewerbungenImBereich.map(
          (bewerbung) => bewerbung.prioritaet
        )
      ) + 1;

    const neueBewerbung = {
      id: `bewerbung-${modul.id}-${Date.now()}`,
      modulId: modul.id,
      vertiefung: zielBereich,
      prioritaet: naechstePrioritaet,
      motivationsschreiben: "",
      gruppenwunsch: "",
      agbAkzeptiert: false,
      status: "entwurf",
    };

    onHinzufuegen(neueBewerbung);
  }

  return (
    <div className="bewerbungsdashboard">
      <Bewerbungsmatrix
        module={alleModule}
        bewerbungen={bewerbungen}
        onPrioritaetAendern={onPrioritaetAendern}
        vertiefungen={vertiefungen}
        onBereichSpaeterVerschieben={onBereichSpaeterVerschieben}
        onBereichReaktivieren={onBereichReaktivieren}
        onBereichAlsBestandenMarkieren={
          onBereichAlsBestandenMarkieren
        }
        onBereichAlsNichtBestandenMarkieren={
          onBereichAlsNichtBestandenMarkieren
        }
      />

      <div className="module-uebersicht">
        <h1>Alle Module</h1>

        <ModulBrowser
          module={alleModule}
          favoritenIds={favoritenIds}
          bewerbungen={bewerbungen}
          vertiefungen={vertiefungen}
          onToggleFavorit={favoritWechseln}
          onBewerben={bewerbungStarten}
        />
      </div>
    </div>
  );
}

export default Bewerbungsdashboard;
