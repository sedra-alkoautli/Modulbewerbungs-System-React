import { useNavigate } from "react-router-dom";
import "./Start.css";

function Start() {
    const navigate = useNavigate();

    const anzahlModule = JSON.parse(
        localStorage.getItem("modules") || "[]"
    ).length;

    return (
        <div className="start-page">

            <div className="start-buttons">

                <button
                    className="start-button"
                    onClick={() => {
                        localStorage.removeItem("draft-new");
                        navigate("/newModule");
                    }}
                >
                    Neues Modul hinzufügen
                </button>

                <button
                    className="start-button"
                    onClick={() => navigate("/erstellteModule")}
                >
                    Bereits erstellte Module einsehen

                    <div className="button-subtitle">
                        {anzahlModule} Modul{anzahlModule !== 1 ? "e" : ""} erstellt
                    </div>
                </button>

                 <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/")}
                >
                    Zurück
                </button>

            </div>

        </div>
    );
}

export default Start;