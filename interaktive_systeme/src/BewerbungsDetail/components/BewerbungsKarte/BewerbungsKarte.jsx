import styles from "./BewerbungsKarte.module.css";

function BewerbungsKarte({
  bewerbung,
  modul,
  gesperrt,
  onFeldAendern,
  onZurueckziehen,
  onPrioritaetAendern,
  istErsteBewerbung,
  istLetzteBewerbung,
}) {
  const erfordertMotivationsschreiben =
    modul.benoetigtMotivationsschreiben ?? true;

  const erfordertGruppenwunsch =
    modul.benoetigtGruppenwunsch ?? true;

  const motivationsschreibenFehlt =
    erfordertMotivationsschreiben &&
    bewerbung.motivationsschreiben.trim() === "";

  const agbFehlt =
    modul.agbAktiv && !bewerbung.agbAkzeptiert;

  return (
    <article className={styles.karte}>
      <div className={styles.kopf}>
        <div>
          <h2 className={styles.modulName}>{modul.name}</h2>
          <p className={styles.professor}>{modul.professor}</p>
        </div>

        <div className={styles.prioritaetsBereich}>
  <span className={styles.prioritaet}>
    Prio {bewerbung.prioritaet}
  </span>

  <div className={styles.pfeile}>
    <button
      type="button"
      disabled={istErsteBewerbung || gesperrt}
      onClick={() =>
        onPrioritaetAendern(bewerbung.id, "hoch")
      }
      aria-label="Priorität erhöhen"
      title="Nach oben verschieben"
    >
      ▲
    </button>

    <button
      type="button"
      disabled={istLetzteBewerbung || gesperrt}
      onClick={() =>
        onPrioritaetAendern(bewerbung.id, "runter")
      }
      aria-label="Priorität verringern"
      title="Nach unten verschieben"
    >
      ▼
    </button>
  </div>
</div>
      </div>

      {erfordertMotivationsschreiben && (
        <label className={styles.feld}>
          <span>
            Motivationsschreiben
            <strong className={styles.pflicht}> *</strong>
          </span>

          <textarea
            id={`motivationsschreiben-${bewerbung.id}`}
            className={
              motivationsschreibenFehlt
                ? styles.textareaFehlt
                : undefined
            }
            value={bewerbung.motivationsschreiben}
            maxLength={1000}
            placeholder="Schreiben Sie hier, warum Sie sich für dieses Modul interessieren"
            disabled={gesperrt}
            onChange={(event) =>
              onFeldAendern(
                bewerbung.id,
                "motivationsschreiben",
                event.target.value
              )
            }
          />

          <small className={styles.zaehler}>
            {bewerbung.motivationsschreiben.length}/1000
          </small>
        </label>
      )}

      {erfordertGruppenwunsch && (
        <label className={styles.feld}>
          <span>Gruppenwunsch</span>

          <input
            type="text"
            value={bewerbung.gruppenwunsch}
            maxLength={255}
            placeholder="Optionalen Gruppenwunsch eingeben"
            disabled={gesperrt}
            onChange={(event) =>
              onFeldAendern(
                bewerbung.id,
                "gruppenwunsch",
                event.target.value
              )
            }
          />

          <small className={styles.zaehler}>
            {bewerbung.gruppenwunsch.length}/255
          </small>
        </label>
      )}

      {modul.agbAktiv && (
        <label className={styles.feld}>
          <span>
            Bedingungen
            <strong className={styles.pflicht}> *</strong>
          </span>

          <p className={styles.agbText}>{modul.agbText}</p>

          <label
            className={
              agbFehlt
                ? `${styles.agbCheckboxZeile} ${styles.agbCheckboxFehlt}`
                : styles.agbCheckboxZeile
            }
          >
            <input
              type="checkbox"
              checked={bewerbung.agbAkzeptiert}
              disabled={gesperrt}
              onChange={(event) =>
                onFeldAendern(
                  bewerbung.id,
                  "agbAkzeptiert",
                  event.target.checked
                )
              }
            />
            Ich stimme diesen Bedingungen zu
          </label>
        </label>
      )}

      <div className={styles.buttonBereich}>
        <button
          type="button"
          className={styles.zurueckziehenButton}
          disabled={gesperrt}
          onClick={() => onZurueckziehen(bewerbung.id)}
        >
          Zurückziehen
        </button>
      </div>
    </article>
  );
}

export default BewerbungsKarte;