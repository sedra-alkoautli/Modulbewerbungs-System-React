import "./Wahlpflichtformular.css";
import ModuleSearch from "./ModuleSearch";

function WahlpflichtFormular({   
    angebotTyp,
    projekt,
    setProjekt,
    mhbModules,
    moduleQuery,
    setModuleQuery,
    selectedModule,
    setSelectedModule}) {
        
    const change = (e) => {
        const { name, value, checked, type } = e.target;

        setProjekt(prev => ({
            ...prev,
            [name]: type === "checkbox"
                ? checked
                : value
        }));
    };

    console.log("Formular", projekt);

    return (
        <>
            {angebotTyp === "mhb" && (
                <ModuleSearch
                    mhbModules={mhbModules}
                    moduleQuery={moduleQuery}
                    setModuleQuery={setModuleQuery}
                    selectedModule={selectedModule}
                    setSelectedModule={setSelectedModule}

                />
            )}

            {angebotTyp === "projekt" && (
                <div className="projekt-form">
                    <h3>Projekt</h3>
                    <div className="study-box">
                      <div className="study-title">MMI</div>

                      <label>
                        <input                               
                              type="checkbox"
                              name="mmiWp"
                              checked={projekt.mmiWp}
                              onChange={change}/>
                        Wahlpflichtmodul 1-8 mit Angebot ohne Beschreibung im MHB
                      </label>

                      <br />

                      <label>
                            <input                               
                              type="checkbox"
                              name="mmiMaster"
                              checked={projekt.mmiMaster}
                              onChange={change}/>
                        Masterprojekt 1-3, Individuelle Projekte
                      </label>
                    </div>

                    <div className="study-box">
                        <div className="study-title">BMI</div>
                        <div className="bmi-row">

                            <div className="bmi-year">
                                2018
                            </div>

                            <div className="bmi-content">

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiItp12018"
                                        checked={projekt.bmiItp12018}
                                        onChange={change}
                                    />
                                    Informatikprojekt 1
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiItp22018"
                                        checked={projekt.bmiItp22018}
                                        onChange={change}
                                    />
                                    Informatikprojekt 2
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiMed2018"
                                        checked={projekt.bmiMed2018}
                                        onChange={change}
                                    />
                                    Medienprojekt A/B
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiVertbd2018"
                                        checked={projekt.bmiVertbd2018}
                                        onChange={change}
                                    />
                                    Vertiefung B/D
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiIndver2018"
                                        checked={projekt.bmiIndver2018}
                                        onChange={change}
                                    />
                                    Individuelle Vertiefung
                                </label>

                            </div>

                            <div className="bmi-year">
                                2025
                            </div>

                            <div className="bmi-content">

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiItp12025"
                                        checked={projekt.bmiItp12025}
                                        onChange={change}
                                    />
                                    Informatikprojekt 1
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiItp22025"
                                        checked={projekt.bmiItp22025}
                                        onChange={change}
                                    />
                                    Informatikprojekt 2
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiMed2025"
                                        checked={projekt.bmiMed2025}
                                        onChange={change}
                                    />
                                    Medienprojekt A/B
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiWpmMab"
                                        checked={projekt.bmiWpmMab}
                                        onChange={change}
                                    />
                                    WPM Medien A/B
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="bmiWpmInd"
                                        checked={projekt.bmiWpmInd}
                                        onChange={change}
                                    />
                                    WPM Individuell
                                </label>
                              </div>
                        </div>

                    </div>

                    <div className="study-box">
                        <div className="study-title">BMT</div>

                        <div className="bmt-section">

                        {/* 2018 */}
                        <div className="bmi-row">

                            <div className="bmi-year">
                                2018
                            </div>

                            <div className="bmt-content">

                                {/* Zeile 1 */}
                                <div className="bmt-line">

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtWpAktiv2018"
                                            checked={projekt.bmtWpAktiv2018}
                                            onChange={change}
                                        />
                                        Wahlpflichtmodul 2-4 als
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="bmtWpTyp2018"
                                            value="Fachmodul"
                                            checked={projekt.bmtWpTyp2018 === "Fachmodul"}
                                            onChange={change}
                                            disabled={!projekt.bmtWpAktiv2018}
                                        />
                                        Fachmodul
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="bmtWpTyp2018"
                                            value="Wahlmodul"
                                            checked={projekt.bmtWpTyp2018 === "Wahlmodul"}
                                            onChange={change}
                                            disabled={!projekt.bmtWpAktiv2018}
                                        />
                                        Wahlmodul
                                    </label>

                                </div>


                                {/* Zeile 2 */}
                                <div className="bmt-line">

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtProjektAktiv2018"
                                            checked={projekt.bmtProjektAktiv2018}
                                            onChange={change}
                                        />
                                        Projektmodul mit
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="bmtProjektCP2018"
                                            value="5"
                                            checked={projekt.bmtProjektCP2018 === "5"}
                                            onChange={change}
                                            disabled={!projekt.bmtProjektAktiv2018}
                                        />
                                        5 CP
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="bmtProjektCP2018"
                                            value="10"
                                            checked={projekt.bmtProjektCP2018 === "10"}
                                            onChange={change}
                                            disabled={!projekt.bmtProjektAktiv2018}
                                        />
                                        10 CP
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="bmtProjektCP2018"
                                            value="5oder10"
                                            checked={projekt.bmtProjektCP2018 === "5oder10"}
                                            onChange={change}
                                            disabled={!projekt.bmtProjektAktiv2018}
                                        />
                                        5 oder 10 CP
                                    </label>

                                </div>


                                {/* Zeile 3 */}
                                <div className="bmt-line">

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtInd2018"
                                            checked={projekt.bmtInd2018}
                                            onChange={change}
                                        />
                                        Individuelle Vertiefung
                                    </label>

                                </div>

                            </div>

                        </div>


                        {/* 2025 */}

                        <div className="bmi-row">

                            <div className="bmi-year">
                                2025
                            </div>

                            <div className="bmt-content">

                                <div className="bmt-line">

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtFocAB2025"
                                            checked={projekt.bmtFocAB2025}
                                            onChange={change}
                                        />
                                        Fokusmodul A/B
                                    </label>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtWPM152025"
                                            checked={projekt.bmtWPM152025}
                                            onChange={change}
                                        />
                                        Wahlpflichtmodul 1-5
                                    </label>

                                </div>


                                <div className="bmt-line">

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="bmtInd2025"
                                            checked={projekt.bmtInd2025}
                                            onChange={change}
                                        />
                                        Individuelles Wahlpflichtmodul
                                    </label>

                                </div>
                                </div>
                            </div>

                        </div>

                    </div>
        
                    <div className="study-box">
                        <div className="study-title">BTB</div>
                        <label className="checkbox-row">
                          <input
                              type="checkbox"
                              name="btbAktiv"
                              checked={projekt.btbAktiv}
                              onChange={change}
                          />
                          Vertiefungsmodul mit
                      </label>

                      <label>
                          <input
                              type="radio"
                              name="btbTyp"
                              value="5"
                              checked={projekt.btbTyp === "5"}
                              onChange={change}
                              disabled={!projekt.btbAktiv}
                          />
                          5 CP
                      </label>

                      <label>
                          <input
                              type="radio"
                              name="btbTyp"
                              value="10"
                              checked={projekt.btbTyp === "10"}
                              onChange={change}
                              disabled={!projekt.btbAktiv}
                          />
                          10 CP
                      </label>

                      <label>
                          <input
                              type="radio"
                              name="btbTyp"
                              value="5oder10"
                              checked={projekt.btbTyp === "5oder10"}
                              onChange={change}
                              disabled={!projekt.btbAktiv}
                          />
                          5 oder 10 CP
                      </label>
                    </div>

              <div className="study-box">
                <div className="study-title">DAISY</div>
                  
                  <label>
                          <input
                              type="checkbox"
                              name="daisyAktiv"
                              checked={projekt.daisyAktiv}
                              onChange={change}
                          />
                      Individuelle Vertiefung
                  </label>
                </div>
              </div>
                
            )}
            
        </>
    );
}
export default WahlpflichtFormular;