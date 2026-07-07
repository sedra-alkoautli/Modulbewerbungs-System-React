import styles from "./TabNavigation.module.css";

const tabs = [
  {
    id: "medienprojektA",
    label: "Medienprojekt A",
  },
  {
    id: "vertiefungA",
    label: "Vertiefung A",
  },
  {
    id: "vertiefungB",
    label: "Vertiefung B",
  },
  {
    id: "indivVertiefung",
    label: "Individuelle Vertiefung",
  },
  {
    id: "offeneModule",
    label: "offen gelassene Module",
  },
];

function TabNavigation({
  aktiverBereich,
  onTabWechsel,
}) {
  return (
    <nav
      className={styles.navigation}
      aria-label="Wahlbereiche"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`${styles.tab} ${
            aktiverBereich === tab.id
              ? styles.aktiv
              : ""
          }`}
          onClick={() => onTabWechsel(tab.id)}
          aria-pressed={aktiverBereich === tab.id}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

export default TabNavigation;