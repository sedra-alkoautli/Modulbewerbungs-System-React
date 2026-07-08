import "./Vorschau.css";
import { useState } from "react";

function Vorschau({
    angebotTyp,
    projekt,
    semester,
    beschreibung,
    organisation,
    bewerbung,
    onClose
}) {

    const [showDetails, setShowDetails] = useState(false);

    const jetzt = new Date();
    const monat = jetzt.getMonth() + 1;

    const winterJahr =
        monat >= 1 && monat <= 9
            ? jetzt.getFullYear() - 1
            : jetzt.getFullYear();

    const sommerJahr =
        monat >= 10
            ? jetzt.getFullYear() + 1
            : jetzt.getFullYear();

    const aktuellesSemester =
        monat >= 4 && monat <= 9 ? "sose" : "wise";

    const getSemesterText = (semester) => {
        switch (semester) {
            case "jedes":
                return "Jedes Semester";

            case "wise":
                return "Jedes WiSe";

            case "sose":
                return "Jedes SoSe";

            case "wird":
                return "Wird (vorübergehend oder noch) nicht angeboten";
        }

        if (semester.startsWith("wise")) {
            const jahr1 = semester.slice(4, 8);
            const jahr2 = semester.slice(8);
            return `Nur WiSe ${jahr1}/${jahr2}`;
        }

        if (semester.startsWith("sose")) {
            return `Nur SoSe ${semester.slice(4)}`;
        }

        return semester;
    };
        
    return (
        <div className="preview-overlay">

            <div className="preview-window">

                <button
                    className="preview-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="preview-header">

                    <img
                        src={
                            beschreibung.bild ||
                            "https://placehold.co/250x180?text=Kein+Bild"
                        }
                        alt=""
                    />

                    <div className="preview-info">

                        <h1>{beschreibung.titel}</h1>

                        <p>
                            {beschreibung.pruefer}
                            {beschreibung.betreuer
                                ? `, ${beschreibung.betreuer}`
                                : ""}
                        </p>

                        <p>{beschreibung.kurzbeschreibung}</p>

                        <div className="preview-meta">

                            <div>
                                <strong>Termine</strong>
                                <br />
                                {organisation.termine || "-"}
                            </div>

                            <div>
                                <strong>Ort</strong>
                                <br />
                                {organisation.ort || "-"}
                            </div>

                        </div>

                    </div>

                </div>

                <hr />
                <div className="preview-toggle">
                    <button
                        className="preview-toggle-button"
                        onClick={() => setShowDetails(!showDetails)}
                    >
                        {showDetails ? "Weniger anzeigen ▲" : "Mehr anzeigen ▼"}
                    </button>
                </div>
                {showDetails && (
                    <div className="preview-content">

                        <div className="preview-left">

                            <p>
                                <strong>Plätze</strong><br />
                                {(organisation.keineBeschraenkung ||
                                (organisation.min === 0 && organisation.max === 0))
                                    ? "Keine Beschränkung"
                                    : organisation.min === organisation.max
                                        ? `Für bis zu ${organisation.min} Teilnehmende`
                                        : `Für ${organisation.min} - ${organisation.max} Teilnehmende`}
                            </p>

                            <p>
                                <strong>Erstes Treffen</strong><br />
                                {organisation.erstesTreffen || "-"}
                            </p>

                            <p>
                                <strong>Semester</strong><br />
                                {getSemesterText(semester) || "-"}
                            </p>

                            <p>
                                <strong>Zeugnistitel</strong><br />
                                {beschreibung.zeugnistitel}
                            </p>

                        </div>

                        <div className="preview-right">

                            <p>{beschreibung.langbeschreibung}</p>

                            <br />

                            {beschreibung.pruefArt && (
                                <p>
                                    <strong>Prüfungsform:</strong>{" "}
                                    {beschreibung.pruefArt}
                                </p>
                            )}

                            {beschreibung.pruefVorraussetzung && (
                                <p>
                                    <strong>Prüfungsvoraussetzung:</strong>{" "}
                                    {beschreibung.pruefVorraussetzung}
                                </p>
                            )}

                            {beschreibung.masterAnforderung && (
                                <p>
                                    <strong>Master Zusatzleistung:</strong>{" "}
                                    {beschreibung.masterAnforderung}
                                </p>
                            )}

                        </div>

                    </div>
                )}
            </div>

        </div>
    );
}

export default Vorschau;