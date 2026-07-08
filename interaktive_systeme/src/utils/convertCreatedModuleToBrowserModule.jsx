// Ordnet die in WahlpflichtFormular.jsx angekreuzten BMI-Checkboxen den
// Bereichs-IDs aus mockVertiefungen.js zu, damit ein Modul nur in den
// Bereichen der BewerbungsDetail-Ansicht auftaucht, die tatsächlich
// angekreuzt wurden.
const BEREICHE_JE_PROJEKT_FELD = {
    bmiItp12018: ["informatikprojekt1"],
    bmiItp12025: ["informatikprojekt1"],
    bmiItp22018: ["informatikprojekt2"],
    bmiItp22025: ["informatikprojekt2"],
    bmiMed2018: ["medienprojektA", "medienprojektB"],
    bmiMed2025: ["medienprojektA", "medienprojektB"],
    bmiVertac2018: ["vertiefungA", "vertiefungC"],
    bmiVertbd2018: ["vertiefungB", "vertiefungD"],
    bmiIndver2018: ["vertiefungA", "vertiefungB", "vertiefungC", "vertiefungD", "indivVertiefung"],
    bmiWpmMab: ["vertiefungB", "vertiefungD"],
    bmiWpmInd: ["vertiefungA", "vertiefungB", "vertiefungC", "vertiefungD", "indivVertiefung"],
};

function ermittleBereich(projekt) {
    if (!projekt) return [];

    const bereiche = new Set();

    for (const [feld, ziele] of Object.entries(BEREICHE_JE_PROJEKT_FELD)) {
        if (projekt[feld]) {
            ziele.forEach(ziel => bereiche.add(ziel));
        }
    }

    return [...bereiche];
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
        bereich: ermittleBereich(modul.projekt),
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
