import { useNavigate } from "react-router-dom";
import {useEffect, useState} from "react";
import "./NewModule.css";
import "./ErstellteModule.css";

function ErstellteModule() {

    const [modules, setModules] = useState([]);
    const navigate = useNavigate();

    const bewerbungsphase = localStorage.getItem("bewerbungsphase");


    useEffect(() => {
        const saved =
            JSON.parse(localStorage.getItem("modules") || "[]");
        setModules(saved);
    }, []);


    const deleteModule = (id) => {
        if (!window.confirm("Modul löschen?"))
            return;
        const updated =
            modules.filter(m => m.id !== id);
        localStorage.setItem(
            "modules",
            JSON.stringify(updated)
        );
        setModules(updated);
    };
    

    return (

        <div className="erstellte-module-page">

            <h1>Erstellte Module</h1>

            {modules.map(module => (
                <div className="module-card" key={module.id}>

                    <img
                        className="module-image"
                        src={module.beschreibung.bild || "/placeholder.png"}
                        alt=""
                    />

                    <div className="module-main">

                        <h3>{module.beschreibung.titel || "Titel nicht gesetzt"}</h3>

                        <div className="module-prof">
                            {module.beschreibung.pruefer || "Prüfer nicht gesetzt"}
                        </div>

                        <p className="module-text">
                            {module.beschreibung.kurzbeschreibung || "Keine Kurzbeschreibung vorhanden"}
                        </p>

                        <div className="module-bottom">

                            <div>
                                <strong>Termine</strong><br />
                                {module.organisation.termine || "-"}
                            </div>

                            <div>
                                <strong>Ort</strong><br />
                                {module.organisation.ort || "-"}
                            </div>

                            <div className="module-actions">

                                {(bewerbungsphase === "laufend" || bewerbungsphase === "nach") && (
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => navigate(`/bewerbungen/${module.id}`)}
                                    >
                                        Bewerbungen
                                    </button>
                                )}

                                <button
                                    className="btn btn-primary"
                                    onClick={() => navigate(`/newModule/${module.id}`)}
                                >
                                    Bearbeiten
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() => deleteModule(module.id)}
                                >
                                    Löschen
                                </button>
                            </div>

                        </div>

                    </div>

                </div>
            ))}
            <div className="bottombar">
                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/Start")}
                >
                    Zurück zum Menü
                </button>
          </div>
        </div>
    );
}

export default ErstellteModule;