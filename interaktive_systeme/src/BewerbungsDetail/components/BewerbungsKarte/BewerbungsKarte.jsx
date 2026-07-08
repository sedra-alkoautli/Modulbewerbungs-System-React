import styles from "./BewerbungsKarte.module.css";

function BewerbungsKarte({
  bewerbung,
  modul,
  onFeldAendern,
  onZurueckziehen,
  onPrioritaetAendern,
  istErsteBewerbung,
  istLetzteBewerbung,
}) {
  const motivationsschreibenFehlt =
    bewerbung.motivationsschreiben.trim() === "";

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
      disabled={istErsteBewerbung}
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
      disabled={istLetzteBewerbung}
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

      <label className={styles.feld}>
        <span>Gruppenwunsch</span>

        <input
          type="text"
          value={bewerbung.gruppenwunsch}
          maxLength={255}
          placeholder="Optionalen Gruppenwunsch eingeben"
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

      <div className={styles.buttonBereich}>
        <button
          type="button"
          className={styles.zurueckziehenButton}
          onClick={() => onZurueckziehen(bewerbung.id)}
        >
          Zurückziehen
        </button>
      </div>
    </article>
  );
}

export default BewerbungsKarte;