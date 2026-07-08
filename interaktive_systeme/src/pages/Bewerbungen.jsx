import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import dummyBewerbungen from "./dummyBewerbungen";
import "./Bewerbungen.css";

function Bewerbungen({ bewerbungen: eigeneBewerbungen }) {

    const { id } = useParams();
    const navigate = useNavigate();

    // Modul laden
    const modules = JSON.parse(localStorage.getItem("modules") || "[]");
    const modul = modules.find(m => m.id === id);

    // Eigene Bewerbung(en) für dieses Modul in die gleiche
    // Darstellungsform wie dummyBewerbungen bringen.
    const eigeneBewerbungenFuerModul = (eigeneBewerbungen ?? [])
        .filter(b => b.modulId === id)
        .map(b => ({
            id: b.id,
            name: "Fridolin Quack",
            matrikel: "123456",
            motivation: b.motivationsschreiben,
            gruppe: b.gruppenwunsch || "Kein Gruppenwunsch",
            agbAkzeptiert: b.agbAkzeptiert,
            angenommen: false
        }));

    const [bewerbungen, setBewerbungen] = useState([
        ...dummyBewerbungen,
        ...eigeneBewerbungenFuerModul
    ]);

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
        setBewerbungen(prev =>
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

                        {!bewerbung.automatischZusagen &&(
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