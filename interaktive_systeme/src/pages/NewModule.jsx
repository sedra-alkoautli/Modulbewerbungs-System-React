import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {useParams} from "react-router-dom";
import "./NewModule.css";
import "./Wahlpflichtformular.css";
import WahlpflichtFormular from "./Wahlpflichtformular";
import Beschreibung from "./Beschreibung";
import Semester from "./Semester";
import Organisation from "./Organisation";
import Bewerbungsmodalitaeten from "./Bewerbungsmodalitaeten"
import Vorschau from "./Vorschau";

function NewModule() {

  const navigate = useNavigate();

  const [showPreview, setShowPreview] = useState(false);

  //MHB oder Projekt
  const [angebotTyp, setAngebotTyp] = useState("");

  //Initialwerte der Auswahl
  const initialProjekt = {
    mmiWp: false,
    mmiMaster: false,

    bmiItp12018: false,     // Informatikprojekt 1
    bmiItp22018: false,     // Informatikprojekt 2
    bmiMed2018: false,      // Medienprojekt A/B
    bmiVertac2018: false,   // Vertiefung A/C
    bmiVertbd2018: false,   // Vertiefung B/D
    bmiIndver2018: false,   //Individuelle Vertiefung

    bmiItp12025: false,
    bmiItp22025: false,
    bmiMed2025: false,
    bmiWpmIab: false,
    bmiWpmMab: false,
    bmiWpmInd: false,

    bmtWpAktiv2018: false,
    bmtWpTyp2018: "",

    bmtProjektAktiv2018: false,
    bmtProjektCP2018: "",

    bmtInd2018: false,
    bmtInd2025: false,
    bmtFocAB2025: false,
    bmtWPM152025: false,
    bmtFac132025: false,

    btbAktiv: false,
    btbTyp: "",

    daisyAktiv: false
  };

  const initialBeschreibung = {
      titel: "",
      kurzTitel: "",
      zeugnistitel: "",
      pruefer: "",
      betreuer: "",
      bild:"",
      bildunterschrift: "",
      kurzbeschreibung: "",
      langbeschreibung: "",
      pruefVorraussetzung: "",
      pruefArt: "",
      masterAnforderung: ""
  };

  const initialOrganisation = {
      termine: "",
      ort: "",
      erstesTreffen: "",
      min: 0,
      max: 0,
      anmerkung: "",
      keineBeschraenkung: false
  };

  const initialBewerbung = {
      automatischZusagen: true,
      motivationsschreiben: false,
      gruppenwunsch: false,

      agbAktiv: false,
      agbText: "",

      autoEinschreiben: false,

      externeBewerbung: false,
      externerWeg: ""
  };

  //Für den Aktuellen Schritt(Semester, Orga, etc.)
  const [currentStep, setCurrentStep] = useState(0);

  const [projekt, setProjekt] = useState(initialProjekt);
  const [beschreibung, setBeschreibung] = useState(initialBeschreibung);
  const [semester, setSemester] =useState("wird");
  const [organisation, setOrganisation] = useState(initialOrganisation);
  const [bewerbung, setBewerbung] = useState(initialBewerbung);

  const steps = [
    {
      title: "Wahlpflichtmodule",
      subtitle: "Allgemein & Modularten",
    },
    {
      title: "Beschreibung",
      subtitle: "Beschreibung & Details",
    },
    {
      title: "Semester"
    },
    {
      title: "Organisation",
      subtitle: "Termine & Plätze",
    },
    {
      title: "Bewerbungsmodalitäten",
      subtitle: "Regeln & Bedingungen",
    }
  ];

      //Check für Master Zusatz
    const mmiAktiv =
        projekt.mmiWp || projekt.mmiMaster;

    const anderesStudiumAktiv =
        projekt.bmiItp12018 ||
        projekt.bmiItp22018 ||
        projekt.bmiMed2018 ||
        projekt.bmiVertac2018 ||
        projekt.bmiVertbd2018 ||
        projekt.bmiIndver2018 ||

        projekt.bmiItp12025 ||
        projekt.bmiItp22025 ||
        projekt.bmiMed2025 ||
        projekt.bmiWpmIab ||
        projekt.bmiWpmMab ||
        projekt.bmiWpmInd ||

        projekt.bmtWpAktiv2018 ||
        projekt.bmtProjektAktiv2018 ||
        projekt.bmtInd2018 ||
        projekt.bmtInd2025 ||
        projekt.bmtFocAB2025 ||
        projekt.bmtWPM152025 ||
        projekt.bmtFac132025 ||

        projekt.btbAktiv ||
        projekt.daisyAktiv;

    const showMasterZusatzleistung =
        mmiAktiv && anderesStudiumAktiv;


  //Für die API
  const [mhbModules, setMhbModules] = useState([]);
  const [allStudyPrograms, setAllStudyPrograms] = useState([]);
  const [moduleQuery, setModuleQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState(null);
  //Prüferliste
  const [prueferListe, setPrueferListe] = useState([]);
  const [prueferQuery, setPrueferQuery] = useState("");
  const [selectedPruefer, setSelectedPruefer] = useState(null);

  //Vorhandenes Öffnen
  const {id} = useParams();
  const [editingId, setEditingId] = useState(null);

  //Seite zurücksetzen
  const resetPage = () => {
    switch (currentStep) {
         // Wahlpflichtmodule
        case 0:
          if (selectedModule) {
            setProjekt(initialProjekt);
            setAngebotTyp("");
            setModuleQuery("");
            setSelectedModule(null);
            setPrueferQuery("");
            setBeschreibung(prev => ({
                ...initialBeschreibung,
                      betreuer: prev.betreuer,
                      bildunterschrift: prev.bildunterschrift,
                      kurzbeschreibung: prev.kurzbeschreibung,
                      langbeschreibung: prev.langbeschreibung,
                      pruefVorraussetzung: prev.pruefVorraussetzung,
                      pruefArt: prev.pruefArt,
                      masterAnforderung: prev.masterAnforderung
            }));
            console.log("beschreibung.pruefer", beschreibung.pruefer);
            console.log("prueferQuery", prueferQuery);
          }
          else{
            setProjekt(initialProjekt);
            setAngebotTyp("");
            setModuleQuery("");
          }
          break;

        // Beschreibung
        case 1:
          if (selectedModule) {

              setBeschreibung(prev => ({
                  ...initialBeschreibung,

                  titel: prev.titel,
                  kurzTitel: prev.kurzTitel,
                  zeugnistitel: prev.zeugnistitel,
                  pruefer: prev.pruefer
              }));

          } else {

              setBeschreibung(initialBeschreibung);
              setPrueferQuery("");
              setSelectedPruefer(null);

          }

          break;

        // Semester
        case 2:
            setSemester("wird");
            break;

        // Organisation
        case 3:
            setOrganisation(initialOrganisation);
            break;

        // Bewerbung
        case 4:
            setBewerbung(initialBewerbung);
            break;

        default:
            break;
    }
  };

    const examTypeMapping = {
        project: "Projekt",
        portfolio: "Portfolio",
        written_exam: "Klausur",
        oral_exam: "Mündliche Prüfung",
        bachelor_thesis_and_colloquium: "Bachelor Thesis",
        research_paper: "Forschungsarbeit"
    };

  //Speichern
  const buildModule = () => ({
      id: editingId ?? crypto.randomUUID(),

      angebotTyp,

      projekt,
      semester,
      beschreibung,
      organisation,
      bewerbung,

      selectedModule,
      moduleQuery,
      prueferQuery,
      selectedPruefer
  });


  //Aktuelles speichern
  const saveDraft = () => {

      const angebot = buildModule();

      localStorage.setItem(
          `draft-${editingId ?? "new"}`,
          JSON.stringify(angebot)
      );

      alert("Aktueller Stand gespeichert.");
  };
  

  //Speichern und weg
  const saveAndBack = () => {

      const angebot = buildModule();
      const modules = JSON.parse(localStorage.getItem("modules") || "[]");
      const index = modules.findIndex(m => m.id === angebot.id);

      if(index >= 0){
          modules[index] = angebot;
      }
      else{
          modules.push(angebot);
      }
      localStorage.setItem(
          "modules",
          JSON.stringify(modules)
      );

      localStorage.removeItem(
          `draft-${editingId ?? "new"}`
      );

      navigate("/Start");
  };

  useEffect(() => {

      const draftKey = `draft-${id ?? "new"}`;

      const draft = JSON.parse(
          localStorage.getItem(draftKey) || "null"
      );

      // Falls ein Entwurf existiert, diesen laden
      if (draft) {

          setEditingId(draft.id);

          setAngebotTyp(draft.angebotTyp);

          setProjekt(draft.projekt);
          setSemester(draft.semester);
          setBeschreibung(draft.beschreibung);
          setOrganisation(draft.organisation);
          setBewerbung(draft.bewerbung);

          setSelectedModule(draft.selectedModule);
          setModuleQuery(draft.moduleQuery);
          setPrueferQuery(draft.prueferQuery);
          setSelectedPruefer(draft.selectedPruefer);

          return;
      }

      // Kein Entwurf vorhanden und kein Bearbeitungsmodus
      if (!id) return;

      const modules = JSON.parse(
          localStorage.getItem("modules") || "[]"
      );

      const modul = modules.find(
          m => m.id === id
      );

      if (!modul) return;

      setEditingId(modul.id);

      setAngebotTyp(modul.angebotTyp);

      setProjekt(modul.projekt);
      setSemester(modul.semester);
      setBeschreibung(modul.beschreibung);
      setOrganisation(modul.organisation);
      setBewerbung(modul.bewerbung);

      setSelectedModule(modul.selectedModule);
      setModuleQuery(modul.moduleQuery);
      setPrueferQuery(modul.prueferQuery);
      setSelectedPruefer(modul.selectedPruefer);

  }, [id]);


  //Auswahl Verwerfen
  const discardAndBack = () => {

    if (!window.confirm(
        "Alle Eingaben verwerfen und zum Menü zurückkehren?"
    )) return;

    setProjekt(initialProjekt);
    setSemester("wird");

    setBeschreibung(initialBeschreibung);
    setOrganisation(initialOrganisation);
    setBewerbung(initialBewerbung);

    setAngebotTyp("");

    setCurrentStep(0);

    setModuleQuery("");
    setSelectedModule(null);

    setPrueferQuery("");
    setSelectedPruefer(null);

    localStorage.removeItem(
        `draft-${editingId ?? "new"}`
    );

    // Zurück zum Menü
    navigate("/Start");
  };

  //API aufrufen und weitergeben
  useEffect(() => {
    const loadModules = async () => {
      try {
        const response = await fetch(
          `https://meinmoodle.hosting.medien.hs-duesseldorf.de/api/mhb/studyprograms/id/`
        );

        const data = await response.json();


        setAllStudyPrograms(data);

        const allModules = data.flatMap(sp =>
            sp.modules.map(m => ({
                ...m,
                studyProgram: sp.abbreviation,
                examinationRegulation: sp.examinationRegulation
            }))
        );

        const uniqueModules = [
            ...new Map(
                allModules.map(m => [m.module.id, m])
            ).values()
        ];

        //setMhbModules(allModules);

        setMhbModules(uniqueModules);
        

        //console.log(data);

        const allPruefer = data.flatMap(sp =>
            sp.modules.flatMap(m =>
                m.module.revisers.map(r => ({
                    name:
                        `${r.user.title ? r.user.title + " " : ""}` +
                        `${r.user.firstName} ${r.user.lastName}`,
                    email: r.user.email
                }))
            )
        );

        // Duplikate entfernen
        const uniquePruefer = [
            ...new Map(
                allPruefer.map(p => [p.email, p])
            ).values()
        ];
        
        setPrueferListe(uniquePruefer);


      } catch (error) {
        console.error("Fehler beim Laden der MHB-Module:", error);
      }
    };

    if (angebotTyp === "mhb") {
      loadModules();
    }
  }, [angebotTyp]);

  //Katalog erhalten
  function getCataloguesForModule(module, studyPrograms) {

      return module.offeredInCatalogues.map(c =>

          studyPrograms
              .flatMap(sp => sp.catalogues)
              .find(cat => cat.catalogue.id === c.catalogueId)

      ).filter(Boolean);

  }


  //Semester, Beschreibung etc. ändern nach API
  useEffect(() => {

      if (!selectedModule) return;

      //Kataloge finden

      const catalogueIds =
          selectedModule.module.offeredInCatalogues.map(
              c => c.catalogueId
          );

      const catalogues = allStudyPrograms
          .flatMap(sp => sp.catalogues)
          .filter(c =>
              catalogueIds.includes(c.catalogue.id)
          );

      //console.log(catalogues);

      //Richtige Box anticken
      const ids = selectedModule.module.offeredInCatalogues
          .map(c => c.catalogueId);

      setProjekt(prev => ({
          ...prev,


              // MMI
              mmiWp: ids.includes(75),
              mmiMaster: selectedModule.module.nameGerman === "Masterprojekt 1",

              //BMI 
              bmiVertac2018: ids.includes(63),  //63 == Vertiefung A/C == bmiVertac2018
              bmiVertbd2018: ids.includes(72),    //72 == Vertiefung B/D == bmiVertbd2018
              bmiWpmIab: ids.includes(69),      //69 == WPM Informatik A/B == bmiWpmIab
              bmiWpmMab: ids.includes(71),       //71 == WPM Medien A/B == bmiWpmMab
              
              bmiItp12018: selectedModule.module.nameGerman === "Informatikprojekt 1",  
              bmiItp22018: selectedModule.module.nameGerman === "Informatikprojekt 2",
              bmiItp12025: selectedModule.module.nameGerman === "Informatikprojekt 1",
              bmiItp22025: selectedModule.module.nameGerman === "Informatikprojekt 2",
              bmiIndver2018: selectedModule.module.nameGerman === "Individuelle Vertiefung",
              bmiMed2018:
                          (
                              selectedModule.module.nameGerman === "Medienprojekt A" ||
                              selectedModule.module.nameGerman === "Medienprojekt B"
                          ),

              bmiMed2025: 
                          (
                              selectedModule.module.nameGerman === "Medienprojekt A" ||
                              selectedModule.module.nameGerman === "Medienprojekt B"
                          ),

              bmiWpmInd: selectedModule.module.nameGerman === "WPM Individuell",


              // BMT
              bmtWpAktiv2018: selectedModule.module.nameGerman === "Wahlpflichtbereich",
              bmtWpTyp2018: "",
              bmtProjektAktiv2018: false,
              bmtProjektCP2018: "",
              bmtInd2018: selectedModule.module.nameGerman === "Individuelles Wahlpflichtmodul",
              bmtInd2025: selectedModule.module.nameGerman === "Individuelles Wahlpflichtmodul", 
              bmtFocAB2025: selectedModule.module.nameGerman === "Fokusmodul",  
              bmtWPM152025: ids.includes(95),  
              bmtFac132025: ids.includes(42),

              // BTB
              btbAktiv: ids.includes(99), 

              // DAISY
              daisyAktiv: selectedModule.module.nameGerman === "Vertiefungsmodul",  

      }));


      // Semester setzen
      const season = selectedModule.offeredInSeason;

      if (season === "winter_semester") {
          setSemester("wise");
      }
      else if (season === "summer_semester") {
          setSemester("sose");
      }
      else {
          setSemester("wird");
      }

      const manager = selectedModule.module.revisers?.find(
          r => r.role === "module_manager"
      );

      const pruefer = manager
          ? `${manager.user.title ? manager.user.title + " " : ""}${manager.user.firstName} ${manager.user.lastName}`
          : "";

      // Suchfeld aktualisieren
      setPrueferQuery(pruefer);

      setSelectedPruefer({
          name: pruefer
      });

      // Beschreibung aktualisieren
        const pruefVorraussetzung = selectedModule.module.examAttendanceConditionGerman || "";
        const pruefArt = examTypeMapping[selectedModule.module.examType] ?? "";

      setBeschreibung(prev => ({
          ...prev,
          titel: selectedModule.module.nameGerman || "",
          kurzTitel: selectedModule.module.abbreviationGerman || "",
          zeugnistitel:
              `${selectedModule.moduleNumber ?? ""} ${selectedModule.module.nameGerman ?? ""}`.trim(),
          pruefer,
          pruefVorraussetzung,
          pruefArt
      }));

  }, [selectedModule]);



  return (

    <div className="module-page">
        <aside className="sidebar">
            {steps.map((step, index) => {

                if (
                    index > 0 &&
                    (
                        angebotTyp === "" ||
                        (angebotTyp === "mhb" && !selectedModule)
                    )
                ) {
                    return null;
                }

                return (
                    <div
                        key={index}
                        className={`step ${
                            currentStep === index ? "active" : ""
                        }`}
                        onClick={() => setCurrentStep(index)}
                    >
                        <div className="step-circle">
                            {index + 1}
                        </div>

                        <div className="step-content">
                            <h4>{step.title}</h4>
                            <p>{step.subtitle}</p>
                        </div>
                    </div>
                );
            })}
        </aside>

      <main className="form-content">
        <div className="topbar">
            <button
                className="btn btn-secondary"
                onClick={saveDraft}
            >
                Aktuellen Stand speichern
            </button>

            <button
                className="btn btn-third"
                onClick={() => setShowPreview(true)}
            >
                Vorschau
            </button>

            <button
                className="btn btn-danger"
                onClick={resetPage}
            >
                Seite zurücksetzen
            </button>
        </div>

        {currentStep === 0 && (
          <>
              <h2>Wahlpflichtmodule</h2>
              <fieldset className="semester-box">
                <legend>Art des Wahlpflichtangebots</legend>
                  <div className="angebot-radio-group">
                    <label>
                        <input
                            type="radio"
                            name="angebotTyp"
                            value="mhb"
                            checked={angebotTyp === "mhb"}
                            onChange={(e) => setAngebotTyp(e.target.value)}
                        />
                        Angebot laut Modulhandbuch (MHB)
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="angebotTyp"
                            value="projekt"
                            checked={angebotTyp === "projekt"}
                            onChange={(e) => setAngebotTyp(e.target.value)}
                        />
                        Es ist ein Projekt
                    </label>
                  </div>

              </fieldset>

              <WahlpflichtFormular
                angebotTyp={angebotTyp}
                projekt={projekt}
                setProjekt={setProjekt}
                mhbModules={mhbModules}
                moduleQuery={moduleQuery}
                setModuleQuery={setModuleQuery}
                selectedModule={selectedModule}
                setSelectedModule={setSelectedModule}
              />

          </>
        )}
          {currentStep === 1 && (
              <Beschreibung
                  angebotTyp={angebotTyp}
                  beschreibung={beschreibung}
                  setBeschreibung={setBeschreibung}
                  isMhbModule={angebotTyp === "mhb" && selectedModule !== null}
                  prueferListe={prueferListe}
                  prueferQuery={prueferQuery}
                  setPrueferQuery={setPrueferQuery}
                  selectedPruefer={selectedPruefer}
                  setSelectedPruefer={setSelectedPruefer}
                  showMasterZusatzleistung={showMasterZusatzleistung}
              />
          )}
          {currentStep === 2 && (
              <>
              <h2>Semester</h2>
              <Semester
                  angebotTyp={angebotTyp}
                  semester={semester}
                  setSemester={setSemester}
              />
            </>
          )}
          {currentStep === 3 && (
            <>
            <h2>Organisation</h2>
              <Organisation
                  angebotTyp={angebotTyp}
                  organisation={organisation}
                  setOrganisation={setOrganisation}
              />
            </>
          )}

          {currentStep === 4 && (
            <>
              <h2>Bewerbungsmodalitäten</h2>
              <Bewerbungsmodalitaeten
                  angebotTyp={angebotTyp}
                  bewerbung={bewerbung}
                  setBewerbung={setBewerbung}
              />
            </>
          )}

            {showPreview && (
                <Vorschau
                    angebotTyp={angebotTyp}
                    projekt={projekt}
                    semester={semester}
                    beschreibung={beschreibung}
                    organisation={organisation}
                    bewerbung={bewerbung}
                    onClose={() => setShowPreview(false)}
                />
            )}


           <div className="bottombar">
              <button
                  className="btn btn-secondary"
                  onClick={saveAndBack}
              >
                  Speichern und zum Menü
              </button>

              <button
                  className="btn btn-danger"
                  onClick={discardAndBack}
              >
                  Auswahl verwerfen
              </button>
          </div>

      </main>
    </div>
  );
}

export default NewModule;