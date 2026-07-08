import styles from "./TabNavigation.module.css";

function TabNavigation({
  tabs,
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