
export function convertModuleToPreview(modul) {
    return {
        angebotTyp: "mhb",

        projekt: {},

        semester: modul.semester,

        beschreibung: {
            titel: modul.name,
            pruefer: modul.professor,
            bild: modul.bild,
            kurzbeschreibung: modul.kurzBeschreibung,
            langbeschreibung: modul.langBeschreibung,
            zeugnistitel: modul.name,
            pruefArt: modul.pruefungsart,
            pruefVorraussetzung: modul.pruefungsvoraussetzung,
            masterAnforderung: ""
        },

        organisation: {
            termine: modul.termine,
            ort: modul.ort,
            erstesTreffen: modul.erstesTreffen,
            min: 0,
            max: 0,
            keineBeschraenkung: true
        },

        bewerbung: {}
    };
}