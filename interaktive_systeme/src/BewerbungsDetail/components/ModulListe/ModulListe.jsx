import ModulKarte from "../ModulKarte/ModulKarte";
import styles from "./ModulListe.module.css";

function ModulListe({
  module,
  favoritenIds,
  beworbeneModulIds,
  onToggleFavorit,
  onBewerben,
}) {
  return (
    <section className={styles.liste}>
      {module.map((modul) => (
        <ModulKarte
          key={modul.id}
          modul={modul}
          istFavorit={favoritenIds.includes(modul.id)}
          istBeworben={beworbeneModulIds.includes(modul.id)}
          onToggleFavorit={() => onToggleFavorit(modul.id)}
          onBewerben={() => onBewerben(modul)}
        />
      ))}
    </section>
  );
}

export default ModulListe;