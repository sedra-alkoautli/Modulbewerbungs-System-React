import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./StartSeite.css";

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

            <h1>Wahlprozess im FB Medien durchspielen als...</h1>

            <p>Wähle deine Rolle und den aktuellen Stand im Bewerbungsprozess.</p>

            <div className="landing-buttons">

                <button
                    className="landing-button"
                    onClick={() => navigate("/Start")}>
                    <img
                        src="/images/professor.jpg"
                        alt="Professor"
                        className="landing-card-image"
                    />

                    <div className="landing-card-content">
                        <h2>Lehrende</h2>
                        <p>Prof. Quackus</p>
                    </div>
                    <span className="landing-card-arrow">→</span>
                </button>

                <button
                    className="landing-button"
                    onClick={() => navigate("/Overview")}
                >
                    <img
                        src="/images/student.jpg"
                        alt="Studierende"
                        className="landing-card-image"
                    />
                    <div className="landing-card-content">
                        <h2>Studierende</h2>
                        <p>Fridolin Quack</p>
                    </div>
                    <span className="landing-card-arrow">→</span>
                </button>
            </div>

            <div className="phasen-auswahl">
                <p className="phasen-titel">
                    Aktueller Stand im Bewerbungsprozess
                </p>

                <div className="phasen-optionen">
                    <label
                        className={
                            bewerbungsphase === "vor"
                                ? "phasen-option phasen-option-aktiv"
                                : "phasen-option"
                        }
                    >
                        <input
                            type="radio"
                            value="vor"
                            checked={bewerbungsphase === "vor"}
                            onChange={(e) => setBewerbungsphase(e.target.value)}
                        />
                        Vor der Bewerbungsphase
                    </label>

                    <label
                        className={
                            bewerbungsphase === "laufend"
                                ? "phasen-option phasen-option-aktiv"
                                : "phasen-option"
                        }
                    >
                        <input
                            type="radio"
                            value="laufend"
                            checked={bewerbungsphase === "laufend"}
                            onChange={(e) => setBewerbungsphase(e.target.value)}
                        />
                        Während der Bewerbungsphase
                    </label>

                    <label
                        className={
                            bewerbungsphase === "nach"
                                ? "phasen-option phasen-option-aktiv"
                                : "phasen-option"
                        }
                    >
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

        </div>
    );
}

export default StartSeite;