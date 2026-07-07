import FavoritenButton from "../FavoritenButton/FavoritenButton";
import styles from "./ModulKarte.module.css";

function ModulKarte({
  modul,
  istFavorit,
  istBeworben,
  onToggleFavorit,
  onBewerben,
}) {
  return (
    <article className={styles.karte}>
      <div className={styles.kopf}>
        <div className={styles.modulInfo}>
         <h3 className={styles.modulName}>{modul.name}</h3>
         <p className={styles.professor}>{modul.professor}</p>
        </div>

        <FavoritenButton
          istFavorit={istFavorit}
          onToggle={onToggleFavorit}
        />
      </div>

      <div className={styles.untererBereich}>
        <button type="button" className={styles.detailsButton}>
          Details &gt;
        </button>

        <button
          type="button"
          className={styles.bewerbenButton}
          onClick={onBewerben}
          disabled={istBeworben}
        >
          {istBeworben 
           ?"Bereits beworben" 
           : "Jetzt Bewerben"
          }
        </button>
      </div>
    </article>
  );
}

export default ModulKarte;