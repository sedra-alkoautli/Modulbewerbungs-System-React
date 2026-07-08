import BewerbungsKarte from "../BewerbungsKarte/BewerbungsKarte";
import styles from "./BewerbungsListe.module.css";

function BewerbungsListe({
  bewerbungen,
  module,
  gesperrt,
  onFeldAendern,
  onZurueckziehen,
  onPrioritaetAendern,
}) {
  const sortierteBewerbungen = [...bewerbungen].sort(
    (bewerbungA, bewerbungB) =>
      bewerbungA.prioritaet - bewerbungB.prioritaet
  );

  return (
    <section className={styles.liste}>
      {sortierteBewerbungen.map((bewerbung, index) => {
        const modul = module.find(
          (einModul) =>
            einModul.id === bewerbung.modulId
        );

        if (!modul) {
          return null;
        }

        return (
          <BewerbungsKarte
            key={bewerbung.id}
            bewerbung={bewerbung}
            modul={modul}
            gesperrt={gesperrt}
            onFeldAendern={onFeldAendern}
            onZurueckziehen={onZurueckziehen}
            onPrioritaetAendern={onPrioritaetAendern}
            istErsteBewerbung={index === 0}
            istLetzteBewerbung={
              index === sortierteBewerbungen.length - 1
            }
          />
        );
      })}
    </section>
  );
}

export default BewerbungsListe;