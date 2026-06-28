import "./Bewerbungsmodalitaeten.css";

function Bewerbungsmodalitaeten({ bewerbung, setBewerbung }) {

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setBewerbung({
            ...bewerbung,
            [name]: type === "checkbox" ? checked : value
        });
    };

    return (
        <>

            <div className="bewerbung-box">

                <h4>Hier über dieses Plugin</h4>

                <label>
                    <input
                        type="radio"
                        name="bewerbungsart"
                        checked={bewerbung.automatischZusagen}
                        onChange={() =>
                            setBewerbung({
                                ...bewerbung,
                                automatischZusagen: true
                            })
                        }
                    />
                    Allen Interessent*innen automatisch zusagen
                </label>


                <label>
                    <input
                        type="radio"
                        name="bewerbungsart"
                        checked={!bewerbung.automatischZusagen}
                        onChange={() =>
                            setBewerbung({
                                ...bewerbung,
                                automatischZusagen: false
                            })
                        }
                    />
                    Es ist eine Bewerbung notwendig
                </label>


                <div className="indent">

                    <label>
                        <input
                            type="checkbox"
                            name="motivationsschreiben"
                            checked={bewerbung.motivationsschreiben}
                            onChange={handleChange}
                            disabled={bewerbung.automatischZusagen}
                        />
                        Ich erwarte ein Motivationsschreiben
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="gruppenwunsch"
                            checked={bewerbung.gruppenwunsch}
                            onChange={handleChange}
                            disabled={bewerbung.automatischZusagen}
                        />
                        Es kann ein Gruppenwunsch angegeben werden
                    </label>

                </div>



                <label>
                    <input
                        type="checkbox"
                        name="agbAktiv"
                        checked={bewerbung.agbAktiv}
                        onChange={handleChange}
                    />
                    Den folgenden Bedingungen muss zugestimmt werden
                </label>

                <textarea
                    name="agbText"
                    value={bewerbung.agbText}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Bedingungen..."
                    disabled={!bewerbung.agbAktiv}
                />


                <label>
                    <input
                        type="checkbox"
                        name="autoEinschreiben"
                        checked={bewerbung.autoEinschreiben}
                        onChange={handleChange}
                    />
                    Angenommene Studierende automatisch einschreiben
                </label>



                <h4>Extern</h4>

                <label>
                    <input
                        type="checkbox"
                        name="externeBewerbung"
                        checked={bewerbung.externeBewerbung}
                        onChange={handleChange}
                    />
                    Bewerbung über externe Wege
                </label>



                <input
                    name="externerWeg"
                    value={bewerbung.externerWeg}
                    onChange={handleChange}
                    placeholder="Link oder Beschreibung"
                    disabled={!bewerbung.externeBewerbung}
                />
            </div>

        </>
    );
}

export default Bewerbungsmodalitaeten;