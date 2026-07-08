import { useState } from "react";
import FilterPanel from "../FilterPanel/FilterPanel";
import ModulListe from "../ModulListe/ModulListe";
import styles from "./ModulBrowser.module.css";
import ModulSuche from "../ModulSuche/ModulSuche";

function ModulBrowser({
  module,
  favoritenIds,
  bewerbungen,
  vertiefungen,
  aktuellerBereich,
  bewerbenAnzeigen = true,
  onToggleFavorit,
  onBewerben,
  onVerschieben,
  alleModuleUeberschrift = "Alle Module (inkl. bereits beworben)",
}) {
  const [aktiveFilter, setAktiveFilter] = useState({
    professor: "",
    nurFavoriten: false,
  });
  
  const [suchtext, setSuchtext] = useState("");
  
  const [filterGeoeffnet, setFilterGeoeffnet] =
  useState(false); 

  const professoren = [
    ...new Set(module.map((modul) => modul.professor)),
  ];

  const normalisierterSuchtext =
  suchtext.trim().toLowerCase();

const gefilterteModule = module.filter((modul) => {
  const professorPasst =
    aktiveFilter.professor === "" ||
    modul.professor === aktiveFilter.professor;

  const favoritPasst =
    !aktiveFilter.nurFavoriten ||
    favoritenIds.includes(modul.id);

  const modulName =
    modul.name?.toLowerCase() ?? "";

  const professorName =
    modul.professor?.toLowerCase() ?? "";

  const suchePasst =
    normalisierterSuchtext === "" ||
    modulName.includes(normalisierterSuchtext) ||
    professorName.includes(normalisierterSuchtext);

  return (
    professorPasst &&
    favoritPasst &&
    suchePasst
  );
});

const keineSuchtreffer =
  normalisierterSuchtext !== "" &&
  gefilterteModule.length === 0;

const favoritenModule = gefilterteModule.filter(
  (modul) => favoritenIds.includes(modul.id)
);

const nichtFavoritenModule = gefilterteModule.filter(
  (modul) => !favoritenIds.includes(modul.id)
);

  function filterAnwenden(filterWerte) {
    setAktiveFilter(filterWerte);
  }

  return (
    <section className={styles.browser}>
      <div className={styles.werkzeugLeiste}>
  <ModulSuche
    suchtext={suchtext}
    onSuchtextAendern={setSuchtext}
  />

  <div className={styles.filterBereich}>
    <button
      type="button"
      className={`${styles.filterButton} ${
        filterGeoeffnet ? styles.filterButtonAktiv : ""
      }`}
      onClick={() =>
        setFilterGeoeffnet(
          (vorherigerStatus) => !vorherigerStatus
        )
      }
      aria-expanded={filterGeoeffnet}
    >
      <svg
        className={styles.filterIcon}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M3 5h18l-7 8v5l-4 2v-7L3 5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      <span>Filtern</span>
    </button>

    {filterGeoeffnet && (
      <div className={styles.filterPanelPosition}>
        <FilterPanel
          professoren={professoren}
          onAnwenden={filterAnwenden}
        />
      </div>
    )}
  </div>
</div>

 {keineSuchtreffer && (
  <p className={styles.keineSuchtreffer}>
    Keine Module für „{suchtext}“ gefunden.
  </p>
)} 

      <div className={styles.bereich}>
        <h2 className={styles.ueberschrift}>
          Favoriten
        </h2>

        {favoritenModule.length > 0 ? (
          <ModulListe
            module={favoritenModule}
            favoritenIds={favoritenIds}
            bewerbungen={bewerbungen}
            vertiefungen={vertiefungen}
            aktuellerBereich={aktuellerBereich}
            bewerbenAnzeigen={bewerbenAnzeigen}
            onToggleFavorit={onToggleFavorit}
            onBewerben={onBewerben}
            onVerschieben={onVerschieben}
          />
        ) : (
          <p className={styles.leerText}>
             ⭐ Noch keine Favoriten gespeichert.
          </p>
        )}
      </div>

      <div className={styles.bereich}>
        <h2 className={styles.ueberschrift}>
          {alleModuleUeberschrift}
        </h2>

        {nichtFavoritenModule.length > 0 ? (
          <ModulListe
            module={nichtFavoritenModule}
            favoritenIds={favoritenIds}
            bewerbungen={bewerbungen}
            vertiefungen={vertiefungen}
            aktuellerBereich={aktuellerBereich}
            bewerbenAnzeigen={bewerbenAnzeigen}
            onToggleFavorit={onToggleFavorit}
            onBewerben={onBewerben}
            onVerschieben={onVerschieben}
          />
        ) : (
          <p className={styles.leerText}>
            Keine weiteren Module gefunden. Ändere deine Filter oder Suche.
          </p>
        )}
      </div>
    </section>
  );
}

export default ModulBrowser;