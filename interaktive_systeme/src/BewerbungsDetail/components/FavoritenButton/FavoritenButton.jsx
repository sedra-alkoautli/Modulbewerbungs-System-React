import styles from "./FavoritenButton.module.css";

function FavoritenButton({ istFavorit, onToggle }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${
        istFavorit ? styles.aktiv : ""
      }`}
      onClick={onToggle}
      aria-label={
        istFavorit
          ? "Aus Favoriten entfernen"
          : "Zu Favoriten hinzufügen"
      }
      title={
        istFavorit
          ? "Aus Favoriten entfernen"
          : "Zu Favoriten hinzufügen"
      }
    >
      {istFavorit ? "★" : "☆"}
    </button>
  );
}

export default FavoritenButton;