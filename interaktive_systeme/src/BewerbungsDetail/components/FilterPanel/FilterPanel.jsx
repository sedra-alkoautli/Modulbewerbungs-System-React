import { useState } from "react";
import styles from "./FilterPanel.module.css";

function FilterPanel({
  professoren,
  studiengaenge,
  onAnwenden,
}) {
  const [professor, setProfessor] = useState("");
  const [studiengang, setStudiengang] = useState("");
  const [nurFavoriten, setNurFavoriten] = useState(false);

  function filterAnwenden() {
    onAnwenden({
      professor,
      studiengang,
      nurFavoriten,
    });
  }

  function filterZuruecksetzen() {
    setProfessor("");
    setStudiengang("");
    setNurFavoriten(false);

    onAnwenden({
      professor: "",
      studiengang: "",
      nurFavoriten: false,
    });
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.ueberschrift}>
        Filteroptionen
      </h2>

      <label className={styles.feld}>
        <span>Professoren</span>

        <select
          value={professor}
          onChange={(event) =>
            setProfessor(event.target.value)
          }
        >
          <option value="">auswählen</option>

          {professoren.map((professorName) => (
            <option
              key={professorName}
              value={professorName}
            >
              {professorName}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.checkboxBereich}>
        <input
          type="checkbox"
          checked={nurFavoriten}
          onChange={(event) =>
            setNurFavoriten(event.target.checked)
          }
        />

        <span>Nur Favoriten</span>
      </label>

      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.anwendenButton}
          onClick={filterAnwenden}
        >
          Anwenden
        </button>

        <button
          type="button"
          className={styles.zuruecksetzenButton}
          onClick={filterZuruecksetzen}
        >
          Zurücksetzen
        </button>
      </div>
    </div>
  );
}

export default FilterPanel;