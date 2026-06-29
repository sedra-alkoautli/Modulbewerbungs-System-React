import "./Bewerbungsmodalitaeten.css";
import ProfessorSearch from "./Professorsearch";


function Beschreibung({ 
    angebotTyp,
    beschreibung, 
    setBeschreibung, 
    isMhbModule,
    prueferListe,
    prueferQuery,
    setPrueferQuery,
    selectedPruefer,
    setSelectedPruefer,
    showMasterZusatzleistung
}) {

const change = (e) => {
    setBeschreibung({
        ...beschreibung,
        [e.target.name]: e.target.value
    });
};

//Bild Speichern
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {
            setBeschreibung(prev => ({
                ...prev,
                bild: reader.result
            }));
    };

        reader.readAsDataURL(file);
    };


    return (
        <>
            <h2>Beschreibung</h2>

            <div className="beschreibung-grid">

                <div>
                    <label>Titel</label>
                    <input
                        name="titel"
                        value={beschreibung.titel}
                        onChange={change}
                        disabled={isMhbModule}
                    />
                </div>

                <div>
                    <label>Abgekürzter Kursname</label>
                    <input
                        name="kurzTitel"
                        value={beschreibung.kurzTitel}
                        onChange={change}
                        disabled={isMhbModule}
                    />
                </div>

                <div className="full">
                    <label>Zeugnistitel</label>
                    <input
                        name="zeugnistitel"
                        value={beschreibung.zeugnistitel}
                        onChange={change}
                        disabled={isMhbModule}
                    />
                </div>

                <div>
                    <label>Prüfer*in</label>

                        <ProfessorSearch
                            prueferListe={prueferListe}
                            prueferQuery={prueferQuery}
                            setPrueferQuery={setPrueferQuery}
                            setSelectedPruefer={setSelectedPruefer}
                            setBeschreibung={setBeschreibung}
                            isMhbModule={isMhbModule}
                            isLocked={angebotTyp === "mhb" && beschreibung.pruefer !== ""}
                        />
                </div>

                <div>
                    <label>Weitere Betreuer*innen</label>
                    <input
                        name="betreuer"
                        value={beschreibung.betreuer}
                        onChange={change}
                    />
                </div>

                <div className="full">
                    <h3>Inhalt</h3>
                </div>

                <div className="image-upload">
                    <div>
                        <label>Bild</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </div>
                    {beschreibung.bild && (
                        <img
                            src={beschreibung.bild}
                            alt="Vorschau"
                            className="image-preview"
                        />
                    )}
                </div>

                <div>
                    <label>Bildunterschrift</label>
                    <input
                        name="bildunterschrift"
                        value={beschreibung.bildunterschrift}
                        onChange={change}
                    />
                </div>


                <div className="full">
                    <label>Kurz-Beschreibung</label>
                    <textarea
                        rows="3"
                        name="kurzbeschreibung"
                        value={beschreibung.kurzbeschreibung}
                        onChange={change}
                    />
                </div>


                <div className="full">
                    <label>Lang-Beschreibung</label>
                    <textarea
                        rows="8"
                        name="langbeschreibung"
                        value={beschreibung.langbeschreibung}
                        onChange={change}
                    />
                </div>

                 <div>
                    <label>Prüfungsart</label>
                    <input
                        name="pruefArt"
                        value={beschreibung.pruefArt}
                        disabled={isMhbModule}
                        onChange={change}
                    />
                </div>

                <div>
                    <label>Prüfungsvorraussetzungen</label>
                    <input
                        name="pruefVorraussetzung"
                        value={beschreibung.pruefVorraussetzung}
                        disabled={isMhbModule}
                        onChange={change}
                    />
                </div>

                {showMasterZusatzleistung && (
                    <div className="full">
                        <label>Master Zusatzleistung</label>
                        <input
                            name="masterAnforderung"
                            value={beschreibung.masterAnforderung}
                            onChange={change}
                        />
                    </div>
                )}

            </div>
            

        </>
    );
}

export default Beschreibung;