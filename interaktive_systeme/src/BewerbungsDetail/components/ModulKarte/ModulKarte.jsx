import FavoritenButton from "../FavoritenButton/FavoritenButton";
import styles from "./ModulKarte.module.css";

import { useState } from "react";
import { convertModuleToPreview } from "../../../utils/convertModuleToPreview";
import Vorschau from "../../../pages/Vorschau";



function ModulKarte({
  modul,
  istFavorit,
  istBeworben,
  beworbenerBereichName,
  kannVerschobenWerden,
  istImAktuellenBereich,
  bewerbenAnzeigen = true,
  onToggleFavorit,
  onBewerben,
  onVerschieben,
}) {

  const [showPreview, setShowPreview] = useState(false);
  const [previewModule, setPreviewModule] = useState(null);

  return (
    <>
    <article className={styles.karte}>
      <div className={styles.kopf}>
        <img
          className={styles.bild}
          src={
            modul.bild ||
            "https://placehold.co/80x80?text=Kein+Bild"
          }
          alt=""
        />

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

        {bewerbenAnzeigen && (
          <button
            type="button"
            className={styles.bewerbenButton}
            onClick={
              kannVerschobenWerden ? onVerschieben : onBewerben
            }
            disabled={istBeworben && !kannVerschobenWerden}
          >
            {istBeworben
              ? kannVerschobenWerden
                ? `Bereits in ${beworbenerBereichName} beworben, hierher verschieben?`
                : istImAktuellenBereich
                  ? "Bereits hier beworben"
                  : beworbenerBereichName
                    ? `Bereits in ${beworbenerBereichName} beworben`
                    : "Bereits beworben"
              : "Jetzt Bewerben"
            }
          </button>
        )}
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