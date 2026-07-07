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
                     Studierende
                    onClick={() => navigate("/StartStudierende")}>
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