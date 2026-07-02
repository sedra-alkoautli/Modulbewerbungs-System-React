import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function StartSeite() {

    const navigate = useNavigate();

    const [bewerbungsphase, setBewerbungsphase] = useState(
        localStorage.getItem("bewerbungsphase") || "vor"
    );
    
    useEffect(() => {
        localStorage.setItem("bewerbungsphase", bewerbungsphase);
    }, [bewerbungsphase]);


    return (
        <div className="landing-container">

            <h1>Modulverwaltung</h1>

            <p>Bitte wählen Sie Ihren Bereich.</p>

            <div className="landing-buttons">

                <button
                    className="landing-button"
                    onClick={() => navigate("/Start")}
                >
                     Lehrende
                </button>

                <button
                    className="landing-button"
                    onClick={() => navigate("/StartStudierende")}
                >
                     Studierende
                </button>

            </div>

            <div>

                <label>
                    <input
                        type="radio"
                        value="vor"
                        checked={bewerbungsphase === "vor"}
                        onChange={(e) => setBewerbungsphase(e.target.value)}
                    />
                    Vor der Bewerbungsphase
                </label>

                <label>
                    <input
                        type="radio"
                        value="laufend"
                        checked={bewerbungsphase === "laufend"}
                        onChange={(e) => setBewerbungsphase(e.target.value)}
                    />
                    Während der Bewerbungsphase
                </label>

                <label>
                    <input
                        type="radio"
                        value="nach"
                        checked={bewerbungsphase === "nach"}
                        onChange={(e) => setBewerbungsphase(e.target.value)}
                    />
                    Nach der Bewerbungsphase
                </label>

            </div>

        </div>
    );
}

export default StartSeite;