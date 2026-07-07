import styles from "./ModulSuche.module.css";

function ModulSuche({
  suchtext,
  onSuchtextAendern,
}) {
  return (
    <div className={styles.suche}>
      <svg
        className={styles.suchIcon}
        viewBox="0 0 24 24"
        aria-hidden="true"
        >
        <circle
            cx="11"
            cy="11"
            r="7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        />

        <path
            d="M16.5 16.5L21 21"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
        />
        </svg>
      
      <input
        type="search"
        value={suchtext}
        placeholder="Module suchen"
        aria-label="Module suchen"
        onChange={(event) =>
          onSuchtextAendern(event.target.value)
        }
      />

      {suchtext !== "" && (
        <button
          type="button"
          className={styles.loeschenButton}
          onClick={() => onSuchtextAendern("")}
          aria-label="Suchtext löschen"
          title="Suchtext löschen"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default ModulSuche;