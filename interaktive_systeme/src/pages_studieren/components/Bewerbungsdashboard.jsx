import { useNavigate } from "react-router-dom";
import Bewerbungsmatrix from "./Bewerbungsmatrix";
import ModulBrowser from "../../BewerbungsDetail/components/ModulBrowser/ModulBrowser";
import { mockModules } from "../../BewerbungsDetail/data/mockModules.js";
import { convertCreatedModulesToBrowserModules } from "../../utils/convertCreatedModuleToBrowserModule";
import useFavoriten from "../../BewerbungsDetail/hooks/useFavoriten";
import "./Bewerbungsdashboard.css";

function Bewerbungsdashboard({
  bewerbungen,
  onPrioritaetAendern,
  vertiefungen,
  onBereichSpaeterVerschieben,
  onBereichReaktivieren,
  onBereichAlsBestandenMarkieren,
  onBereichAlsNichtBestandenMarkieren,
}) {
  const navigate = useNavigate();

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

  const vorPhase = bewerbungsphase === "vor";

  return (
    <div className="bewerbungsdashboard">
      {vorPhase ? (
        <div className="vor-phase-kopf">
          <div className="vor-phase-kopfzeile">
            <button
              type="button"
              className="vor-phase-zurueck-button"
              onClick={() => navigate("/")}
            >
              ‹ Zurück zum Hauptmenü
            </button>

            <div className="vor-phase-hinweis">
              Die Bewerbungsphase hat noch nicht begonnen. Es
              sind aktuell keine Bewerbungen möglich. Du kannst
              dir aber schon einen Überblick über die Module
              verschaffen und Favoriten markieren.
            </div>
          </div>

          <h1>Module für das kommende Semester</h1>
        </div>
      ) : (
        <Bewerbungsmatrix
          module={alleModule}
          bewerbungen={bewerbungen}
          onPrioritaetAendern={onPrioritaetAendern}
          vertiefungen={vertiefungen}
          bewerbungsphase={bewerbungsphase}
          onBereichSpaeterVerschieben={onBereichSpaeterVerschieben}
          onBereichReaktivieren={onBereichReaktivieren}
          onBereichAlsBestandenMarkieren={
            onBereichAlsBestandenMarkieren
          }
          onBereichAlsNichtBestandenMarkieren={
            onBereichAlsNichtBestandenMarkieren
          }
        />
      )}

      <div className="module-uebersicht">
        <h1>Alle Module</h1>

        <ModulBrowser
          module={alleModule}
          favoritenIds={favoritenIds}
          bewerbungen={bewerbungen}
          vertiefungen={vertiefungen}
          bewerbenAnzeigen={false}
          onToggleFavorit={favoritWechseln}
        />
      </div>
    </div>
  );
}

export default Bewerbungsdashboard;
