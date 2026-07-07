import FavoritenButton from "../FavoritenButton/FavoritenButton";
import styles from "./ModulKarte.module.css";

import { useState } from "react";
import { convertModuleToPreview } from "../../../utils/convertModuleToPreview";
import Vorschau from "../../../pages/Vorschau";



function ModulKarte({
  modul,
  istFavorit,
  istBeworben,
  onToggleFavorit,
  onBewerben,
}) {

  const [showPreview, setShowPreview] = useState(false);
  const [previewModule, setPreviewModule] = useState(null);

  return (
    <>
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
      <button
          type="button"
          className={styles.detailsButton}
          onClick={() => {
              setPreviewModule(convertModuleToPreview(modul));
              setShowPreview(true);
          }}
      >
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

    
    {showPreview && previewModule && (
        <Vorschau
            {...previewModule}
            onClose={() => setShowPreview(false)}
        />
    )}

    </>
  );
}

export default ModulKarte;