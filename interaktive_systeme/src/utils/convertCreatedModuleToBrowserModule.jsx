// Ordnet den in NewModule.jsx gewählten Angebotstyp den Bereichs-IDs
// aus mockVertiefungen.js zu, damit "Jetzt Bewerben" einen passenden
// Bereich findet und das Modul in der BewerbungsDetail-Ansicht auftaucht.
const BEREICHE_JE_ANGEBOTSTYP = {
    projekt: [
        "medienprojektA",
        "medienprojektB",
        "informatikprojekt1",
        "informatikprojekt2",
    ],
    mhb: [
        "vertiefungA",
        "vertiefungB",
        "vertiefungC",
        "vertiefungD",
        "indivVertiefung",
    ],
};

function ermittleBereich(angebotTyp) {
    return BEREICHE_JE_ANGEBOTSTYP[angebotTyp] ?? [];
}

export function convertCreatedModuleToBrowserModule(modul) {
    const beschreibung = modul.beschreibung ?? {};
    const organisation = modul.organisation ?? {};
    const bewerbung = modul.bewerbung ?? {};

    return {
        id: modul.id,
        name: beschreibung.titel || "Unbenanntes Modul",
        professor: beschreibung.pruefer || "",
        studiengang: "",
        bereich: ermittleBereich(modul.angebotTyp),
        benoetigtMotivationsschreiben: Boolean(bewerbung.motivationsschreiben),
        benoetigtGruppenwunsch: Boolean(bewerbung.gruppenwunsch),
        agbAktiv: Boolean(bewerbung.agbAktiv),
        automatischZusagen: Boolean(bewerbung.automatischZusagen),
        agbText: bewerbung.agbText || "",
        kurzBeschreibung: beschreibung.kurzbeschreibung || "",
        langBeschreibung: beschreibung.langbeschreibung || "",
        termine: organisation.termine || "",
        ort: organisation.ort || "",
        pruefungsart: beschreibung.pruefArt || "",
        pruefungsvoraussetzung: beschreibung.pruefVorraussetzung || "",
        plaetze: organisation.keineBeschraenkung ? "" : organisation.max || "",
        bild: beschreibung.bild || "",
        erstesTreffen: organisation.erstesTreffen || "",
        semester: modul.semester || "",
    };
}

export function convertCreatedModulesToBrowserModules(modules) {
    return (modules ?? []).map(convertCreatedModuleToBrowserModule);
}
