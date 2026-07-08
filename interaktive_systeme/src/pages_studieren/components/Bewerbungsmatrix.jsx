import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Bewerbungsmatrix.css";

const SPALTEN_MINDESTBREITE = 240;
const SPALTEN_ABSTAND = 16;


function BewerbungsKarte({
  bewerbung,
  module,
  istErste,
  istLetzte,
  onPrioritaetAendern,
}) {
  const navigate = useNavigate();

  const modul = module.find(
    (m) => m.id === bewerbung.modulId
  );

  if (!modul) return null;

  const erfordertMotivationsschreiben =
    modul.benoetigtMotivationsschreiben ?? true;

  const motivationsschreibenFehlt =
    erfordertMotivationsschreiben &&
    bewerbung.motivationsschreiben.trim() === "";

  const agbFehlt =
    Boolean(modul.agbAktiv) && !bewerbung.agbAkzeptiert;

  function zuMotivationsschreibenSpringen() {
    navigate("/BewerbungsDetail", {
      state: {
        bereich: bewerbung.vertiefung,
        fokusBewerbungId: bewerbung.id,
      },
    });
  }

  return (
    <div
      className={
        motivationsschreibenFehlt || agbFehlt
          ? "bewerbungs-karte fehler"
          : "bewerbungs-karte"
      }
    >
      <div className="karten-titel">
        {modul.name}

        <div className="karten-pfeile">
          <button
            type="button"
            disabled={istErste}
            onClick={() =>
              onPrioritaetAendern(bewerbung.id, "hoch")
            }
            aria-label="Priorität erhöhen"
            title="Nach oben verschieben"
          >
            ^
          </button>

          <button
            type="button"
            disabled={istLetzte}
            onClick={() =>
              onPrioritaetAendern(bewerbung.id, "runter")
            }
            aria-label="Priorität verringern"
            title="Nach unten verschieben"
          >
            ⌄
          </button>
        </div>
      </div>

      {motivationsschreibenFehlt && (
        <button
          type="button"
          className="motivationsschreiben-fehlt-link"
          onClick={zuMotivationsschreibenSpringen}
        >
          Motivationsschreiben fehlt!
        </button>
      )}

      {agbFehlt && (
        <button
          type="button"
          className="motivationsschreiben-fehlt-link"
          onClick={zuMotivationsschreibenSpringen}
        >
          Zustimmung zu den Bedingungen fehlt!
        </button>
      )}
    </div>
  );
}

function SpaltenKopf({ titel, bereich, onSpaeterVerschieben }) {
  const navigate = useNavigate();

  function zuBewerbungsdetailsWechseln() {
    navigate("/BewerbungsDetail", {
      state: { bereich },
    });
  }

  function spaeterVerschieben() {
    const bestaetigt = window.confirm(
      `"${titel}" auf später verschieben? Alle Bewerbungen in diesem Bereich werden dabei gelöscht.`
    );

    if (!bestaetigt) {
      return;
    }

    onSpaeterVerschieben(bereich);
  }

  return (
    <div className="spalten-kopf-segment">
      <button
        type="button"
        className="spalten-titel-link"
        onClick={zuBewerbungsdetailsWechseln}
      >
        <h2>{titel}</h2>
      </button>

      <button
        type="button"
        className="spaeter-button"
        onClick={spaeterVerschieben}
      >
        Später bewerben
      </button>
    </div>
  );
}

function SeitenListe({
  titel,
  daten,
  onReaktivieren,
  onAlsBestandenMarkieren,
  onAlsNichtBestandenMarkieren,
}) {
  const istSpaeterListe = titel.includes("Später");
  const istBestandenListe = titel.includes("bestanden");

  return (
    <section className="seiten-liste">
      <h2>{titel}</h2>

      {daten.map((eintrag) => (
        <div className="seiten-karte" key={eintrag.id}>
          {eintrag.name}

          <div className="seiten-karte-buttons">
            {istSpaeterListe && (
              <>
                <button
                  type="button"
                  className="seiten-karte-button-primary"
                  onClick={() => onReaktivieren(eintrag.id)}
                >
                  Jetzt bewerben
                </button>

                <button
                  type="button"
                  className="seiten-karte-button-secondary"
                  onClick={() =>
                    onAlsBestandenMarkieren(eintrag.id)
                  }
                >
                  Bereits bestanden
                </button>
              </>
            )}

            {istBestandenListe && (
              <button
                type="button"
                className="seiten-karte-button-secondary"
                onClick={() =>
                  onAlsNichtBestandenMarkieren(eintrag.id)
                }
              >
                Noch nicht bestanden
              </button>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

function Bewerbungsmatrix({
  module,
  bewerbungen,
  onPrioritaetAendern,
  vertiefungen,
  onBereichSpaeterVerschieben,
  onBereichReaktivieren,
  onBereichAlsBestandenMarkieren,
  onBereichAlsNichtBestandenMarkieren,
}) {
  const navigate = useNavigate();

  const offeneBereiche = vertiefungen.filter(
    (v) => v.status === "offen"
  );

  const spaeter = vertiefungen.filter(
    (v) => v.status === "spaeter"
  );

  const bestanden = vertiefungen.filter(
    (v) => v.status === "bestanden"
  );

  const bewerbungenProBereich = offeneBereiche.map(({ id }) =>
    bewerbungen
      .filter((bewerbung) => bewerbung.vertiefung === id)
      .sort((a, b) => a.prioritaet - b.prioritaet)
  );

  const spaltenStyle = {
    gridTemplateColumns: `90px repeat(${offeneBereiche.length}, minmax(${SPALTEN_MINDESTBREITE}px, 1fr))`,
  };

  const scrollBereichRef = useRef(null);
  const [kannLinksScrollen, setKannLinksScrollen] = useState(false);
  const [kannRechtsScrollen, setKannRechtsScrollen] = useState(false);

  function scrollStatusAktualisieren() {
    const element = scrollBereichRef.current;

    if (!element) {
      return;
    }

    setKannLinksScrollen(element.scrollLeft > 4);
    setKannRechtsScrollen(
      element.scrollLeft + element.clientWidth <
        element.scrollWidth - 4
    );
  }

  useEffect(() => {
    scrollStatusAktualisieren();
  }, [offeneBereiche.length]);

  function spalteScrollen(richtung) {
    const element = scrollBereichRef.current;

    if (!element) {
      return;
    }

    element.scrollBy({
      left:
        richtung *
        (SPALTEN_MINDESTBREITE + SPALTEN_ABSTAND),
      behavior: "smooth",
    });
  }

  return (
    <div className="matrix-page">
      <button
        type="button"
        className="zurueck-button"
        onClick={() => navigate("/")}
      >
        ‹ Zurück zum Hauptmenü
      </button>

      <h1>Bewerbungen für dieses Semester</h1>

      <div className="matrix-layout">
        <div className="matrix-main">
          {offeneBereiche.length === 0 ? (
            <p className="matrix-leer">
              Aktuell sind keine Bereiche offen. Aktiviere
              rechts einen Bereich über "Jetzt bewerben".
            </p>
          ) : (
            <>
              <div
                className="matrix-scroll-bereich"
                ref={scrollBereichRef}
                onScroll={scrollStatusAktualisieren}
              >
                <div className="matrix-tabelle" style={spaltenStyle}>
                  <div
                    className="prio-spalte-kopf"
                    style={{ gridColumn: 1, gridRow: 1 }}
                  />

                  <div
                    className="spalten-koepfe-hintergrund"
                    style={{
                      gridColumn: `2 / span ${offeneBereiche.length}`,
                      gridRow: 1,
                    }}
                  />

                  {offeneBereiche.map(({ id, name }, spaltenIndex) => (
                    <div
                      key={id}
                      className="spalten-kopf-zelle"
                      style={{
                        gridColumn: spaltenIndex + 2,
                        gridRow: 1,
                      }}
                    >
                      <SpaltenKopf
                        titel={name}
                        bereich={id}
                        onSpaeterVerschieben={
                          onBereichSpaeterVerschieben
                        }
                      />
                    </div>
                  ))}

                  {[1, 2, 3, 4, 5].map((prio) => (
                    <div
                      key={`prio-label-${prio}`}
                      className="prio-spalte-zelle"
                      style={{ gridColumn: 1, gridRow: prio + 1 }}
                    >
                      Prio {prio}
                    </div>
                  ))}

                  {[1, 2, 3, 4, 5].flatMap((prio) =>
                    offeneBereiche.map(({ id }, spaltenIndex) => {
                      const bewerbungenInBereich =
                        bewerbungenProBereich[spaltenIndex];

                      const bewerbung = bewerbungenInBereich.find(
                        (b) => b.prioritaet === prio
                      );

                      const index = bewerbung
                        ? bewerbungenInBereich.findIndex(
                            (b) => b.id === bewerbung.id
                          )
                        : -1;

                      return (
                        <div
                          className="matrix-zeile"
                          key={`${id}-${prio}`}
                          style={{
                            gridColumn: spaltenIndex + 2,
                            gridRow: prio + 1,
                          }}
                        >
                          {bewerbung && (
                            <BewerbungsKarte
                              bewerbung={bewerbung}
                              module={module}
                              istErste={index === 0}
                              istLetzte={
                                index ===
                                bewerbungenInBereich.length - 1
                              }
                              onPrioritaetAendern={
                                onPrioritaetAendern
                              }
                            />
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {offeneBereiche.length > 3 && (
                <div className="matrix-scroll-steuerung">
                  <button
                    type="button"
                    disabled={!kannLinksScrollen}
                    onClick={() => spalteScrollen(-1)}
                    aria-label="Vorherige Spalten anzeigen"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    disabled={!kannRechtsScrollen}
                    onClick={() => spalteScrollen(1)}
                    aria-label="Weitere Spalten anzeigen"
                  >
                    ›
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <aside className="matrix-sidebar">
          <SeitenListe
            titel="Später/Offen lassen"
            daten={spaeter}
            onReaktivieren={onBereichReaktivieren}
            onAlsBestandenMarkieren={
              onBereichAlsBestandenMarkieren
            }
          />

          <SeitenListe
            titel="Bereits bestanden"
            daten={bestanden}
            onAlsNichtBestandenMarkieren={
              onBereichAlsNichtBestandenMarkieren
            }
          />
        </aside>
      </div>
    </div>
  );
}

export default Bewerbungsmatrix;
