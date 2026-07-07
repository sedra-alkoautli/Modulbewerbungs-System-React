import { useNavigate } from "react-router-dom";
import Bewerbungsdashboard from "./components/Bewerbungsdashboard";
import WahlangeboteListe from "./components/WahlangeboteListe";

function Studierende() {

    const navigate = useNavigate();

    //Aktuelle Bewerbungsphase
    const bewerbungsphase =
        localStorage.getItem("bewerbungsphase") || "vor";
        
    //Module von Lehrenden laden
    const modules = JSON.parse(
        localStorage.getItem("modules") || "[]"
    );

    return (
        <>
            <h1>Studierende</h1>

            //Ausgabe von Modulen
            {modules.map(modul => (
                <pre key={modul.id}>
                    {JSON.stringify(modul, null, 2)}
                </pre>
            ))}

            <button onClick={() => navigate("/")}>
                Zurück
            </button>
        </>
    );
}

export default Studierende;