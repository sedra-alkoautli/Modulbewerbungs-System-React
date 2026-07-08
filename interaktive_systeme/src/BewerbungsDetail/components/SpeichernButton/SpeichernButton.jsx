import styles from "./SpeichernButton.module.css";

function SpeichernButton({ gesperrt, onSpeichern }) {
  return (
    <button
      type="button"
      className={styles.button}
      disabled={gesperrt}
      onClick={onSpeichern}
    >
      Speichern
    </button>

  );
}

export default SpeichernButton;