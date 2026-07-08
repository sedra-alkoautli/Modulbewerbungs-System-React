import Bewerbungsmatrix from "./Bewerbungsmatrix";
import ModulBrowser from "../../BewerbungsDetail/components/ModulBrowser/ModulBrowser";
import { mockModules } from "../../BewerbungsDetail/data/mockModules.js";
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

    const zielBereich = modul.bereich?.find((bereichId) =>
      vertiefungen.some(
        (vertiefung) =>
          vertiefung.id === bereichId &&
          vertiefung.status === "offen"
      )
    );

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
      status: "entwurf",
    };

    onHinzufuegen(neueBewerbung);
  }

  return (
    <div className="bewerbungsdashboard">
      <Bewerbungsmatrix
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
          module={mockModules}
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
