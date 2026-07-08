import ModulKarte from "../ModulKarte/ModulKarte";
import styles from "./ModulListe.module.css";

function ModulListe({
  module,
  favoritenIds,
  bewerbungen,
  vertiefungen,
  aktuellerBereich,
  bewerbenAnzeigen = true,
  onToggleFavorit,
  onBewerben,
  onVerschieben,
}) {
  return (
    <section className={styles.liste}>
      {module.map((modul) => {
        const bestehendeBewerbung = bewerbungen.find(
          (bewerbung) => bewerbung.modulId === modul.id
        );

        const beworbenerBereichName = bestehendeBewerbung
          ? vertiefungen.find(
              (vertiefung) =>
                vertiefung.id ===
                bestehendeBewerbung.vertiefung
            )?.name
          : undefined;

        const kannVerschobenWerden = Boolean(
          bestehendeBewerbung &&
            aktuellerBereich &&
            bestehendeBewerbung.vertiefung !== aktuellerBereich
        );

        const istImAktuellenBereich = Boolean(
          bestehendeBewerbung &&
            aktuellerBereich &&
            bestehendeBewerbung.vertiefung === aktuellerBereich
        );

        return (
          <ModulKarte
            key={modul.id}
            modul={modul}
            istFavorit={favoritenIds.includes(modul.id)}
            istBeworben={Boolean(bestehendeBewerbung)}
            beworbenerBereichName={beworbenerBereichName}
            kannVerschobenWerden={kannVerschobenWerden}
            istImAktuellenBereich={istImAktuellenBereich}
            bewerbenAnzeigen={bewerbenAnzeigen}
            onToggleFavorit={() => onToggleFavorit(modul.id)}
            onBewerben={
              onBewerben ? () => onBewerben(modul) : undefined
            }
            onVerschieben={
              onVerschieben
                ? () =>
                    onVerschieben(
                      bestehendeBewerbung.id,
                      aktuellerBereich
                    )
                : undefined
            }
          />
        );
      })}
    </section>
  );
}

export default ModulListe;