import "./Bewerbungsmodalitaeten.css";

function Organisation({ organisation, setOrganisation }) {

    const change = (e) => {
        const { name, value } = e.target;
        let neuerWert = Number(value);
        // Keine negativen Werte
        if (neuerWert < 0) neuerWert = 0;
        setOrganisation(prev => {
            if (name === "min") {
                return {
                    ...prev,
                    min: neuerWert,
                    max: Math.max(prev.max, neuerWert)
                };
            }
            if (name === "max") {
                return {
                    ...prev,
                    max: neuerWert,
                    min: Math.min(prev.min, neuerWert)
                };
            }
            return {
                ...prev,
                [name]: value
            };
        });
    };


    return (
        <>
            <div className="organisation-grid">

                <div>
                    <label>Termine</label>
                    <input
                        name="termine"
                        value={organisation.termine}
                        onChange={change}
                    />
                </div>

                <div>
                    <label>Ort</label>
                    <input
                        name="ort"
                        value={organisation.ort}
                        onChange={change}
                    />
                </div>


                <div>
                    <label>Erstes Treffen</label>

                    <input
                        name="erstesTreffen"
                        value={organisation.erstesTreffen}
                        onChange={change}
                    />

                    <small>
                        Links und Email-Adressen werden in anklickbare Links umgewandelt.
                    </small>

                </div>


                <div></div>


                <div className="full">
                    <h3>Plätze (nur zur Info)</h3>
                </div>


                <div>
                    <label>Min</label>
                    <input
                        type="number"
                        name="min"
                        value={organisation.min}
                        max={organisation.max}
                        onChange={change}
                    />
                </div>


                <div>
                    <label>Max</label>
                    <input
                        type="number"
                        name="max"
                        value={organisation.max}
                        min={organisation.min}
                        onChange={change}
                    />
                </div>


                <div className="full">
                    <label>Anmerkung</label>

                    <input
                        name="anmerkung"
                        value={organisation.anmerkung}
                        onChange={change}
                    />

                    <small>
                        Links und Email-Adressen werden in anklickbare Links umgewandelt.
                    </small>

                </div>

            </div>

        </>
    );
}

export default Organisation;