import styles from "./SpeichernButton.module.css";

function SpeichernButton({ onSpeichern }) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onSpeichern}
    >
      Speichern
    </button>
    
  );
}

export default SpeichernButton;