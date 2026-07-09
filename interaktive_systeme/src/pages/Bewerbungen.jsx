import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import dummyBewerbungen from "./dummyBewerbungen";
import "./Bewerbungen.css";

function Bewerbungen({ bewerbungen: eigeneBewerbungen, onAnnehmen, onAnnahmeZuruecknehmen }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const bewerbungsphase =
    localStorage.getItem("bewerbungsphase") || "vor";

    // Modul laden
    const modules = JSON.parse(localStorage.getItem("modules") || "[]");
    const modul = modules.find(m => m.id === id);
    const automatischZusagen = Boolean(modul?.bewerbung?.automatischZusagen);

    // Eigene Bewerbung(en) für dieses Modul in die gleiche
    // Darstellungsform wie dummyBewerbungen bringen. Der Status
    // kommt direkt aus dem geteilten App-State, damit eine Annahme
    // sich auch auf der Studierenden-Seite widerspiegelt. Ist
    // "automatisch zusagen" aktiv, gilt die Bewerbung immer als
    // angenommen.
    const eigeneBewerbungenFuerModul = (eigeneBewerbungen ?? [])
        .filter(b => b.modulId === id)
        .map(b => ({
            id: b.id,
            name: "Fridolin Quack",
            matrikel: "123456",
            motivation: b.motivationsschreiben,
            gruppe: b.gruppenwunsch || "Kein Gruppenwunsch",
            agbAkzeptiert: b.agbAkzeptiert,
            angenommen: b.status === "angenommen" || automatischZusagen
        }));

    const [dummyState, setDummyState] = useState(dummyBewerbungen);

    const bewerbungen = [...dummyState, ...eigeneBewerbungenFuerModul];

    if (!modul) {
        return (
            <>
                <h1>Modul nicht gefunden</h1>

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/erstellteModule")}
                >
                    Zurück
                </button>
            </>
        );
    }

    const { beschreibung, organisation, bewerbung } = modul;

    const keineBeschraenkung =
        organisation.keineBeschraenkung ||
        (organisation.min === 0 && organisation.max === 0);

    const angenommene = bewerbungen.filter(b => b.angenommen).length;

    const freiePlaetze = keineBeschraenkung
        ? "Keine Beschränkung"
        : angenommene +"/"+ organisation.max;


    const toggleAnnahme = (id) => {
        const eigeneBewerbung = eigeneBewerbungenFuerModul.find(
            b => b.id === id
        );

        // Eigene Bewerbung: Annahme im geteilten App-State
        // pflegen, damit alle anderen Bewerbungen automatisch
        // abgelehnt werden (Demo-Logik).
        if (eigeneBewerbung) {
            if (eigeneBewerbung.angenommen) {
                onAnnahmeZuruecknehmen(id);
            } else {
                onAnnehmen(id);
            }
            return;
        }

        // Dummy-Bewerbung: nur lokale Anzeige umschalten.
        setDummyState(prev =>
            prev.map(b =>
                b.id === id
                    ? { ...b, angenommen: !b.angenommen }
                    : b
            )
        );
    };

    return (
        <>
            <div className="bewerbungen-container">
                <div className="bewerbungen-header">
                    <h1>Bewerbungen</h1>
                    <h2>{beschreibung.titel}</h2>
                </div>

                <div className="bewerbungen-stats">

                    <div className="stat-card">
                        <h3>Bewerbungen</h3>
                        <p>{bewerbungen.length}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Freie Plätze</h3>
                        <p>{freiePlaetze}</p>
                    </div>
                </div>

                {bewerbungen.map(b => (
                    <div className="bewerbung-card" key={b.id}>

                        <h3>{b.name}</h3>

                        <p>
                            <strong>Matrikelnummer:</strong> {b.matrikel}
                        </p>

                        {bewerbung.agbAktiv && b.agbAkzeptiert === false && (
                            <p className="agb-hinweis">
                                Hat Bedingung nicht zugestimmt
                            </p>
                        )}

                        {!bewerbung.automatischZusagen && bewerbung.motivationsschreiben && (
                            <p>
                                <strong>Motivationsschreiben:</strong><br />
                                {b.motivation}
                            </p>
                        )}

                        {!bewerbung.automatischZusagen && bewerbung.gruppenwunsch && (
                            <p>
                                <strong>Gruppenwunsch:</strong><br />
                                {b.gruppe || "Kein Gruppenwunsch"}
                            </p>
                        )}

                        {!bewerbung.automatischZusagen &&(
                            <p>
                                <strong>Status:</strong>{" "}
                                <span
                                    className={`status ${
                                        b.angenommen
                                            ? "angenommen"
                                            : "abgelehnt"
                                    }`}
                                >
                                    {b.angenommen
                                        ? "Angenommen"
                                        : "Nicht angenommen"}
                                </span>
                            </p>
                        )}

                        {!bewerbung.automatischZusagen && bewerbungsphase !== "laufend" &&(
                        <div className="bewerbung-buttons">
                            <button
                                className="btn btn-primary"
                                onClick={() => toggleAnnahme(b.id)}
                            >
                                {b.angenommen
                                    ? "Annahme zurücknehmen"
                                    : "Annehmen"}
                            </button>

                        </div>
                        )}
                    </div>
                ))}

                <div className="bottom-buttons">
                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/erstellteModule")}
                    >
                        Zurück
                    </button>
                </div>
            </div>
        </>
    );
}

export default Bewerbungen;