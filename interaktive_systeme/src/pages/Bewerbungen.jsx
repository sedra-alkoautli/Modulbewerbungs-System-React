import { useNavigate, useParams } from "react-router-dom";

function Bewerbungen() {

    const { id } = useParams();
    const navigate = useNavigate();

    const modules =
        JSON.parse(localStorage.getItem("modules") || "[]");

    const modul =
        modules.find(m => m.id === id);

    return (
        <>
            <h1>Bewerbungen für</h1>

            <h2>{modul?.beschreibung.titel}</h2>

            <p>Hier werden später alle Bewerbungen angezeigt.</p>

            <button
                className="btn btn-secondary"
                onClick={() => navigate("/erstellteModule")}
            >
                Zurück
            </button>
        </>
    );
}

export default Bewerbungen;