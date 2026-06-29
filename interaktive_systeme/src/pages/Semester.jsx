import "./Bewerbungsmodalitaeten.css";

function Semester({ semester, setSemester }) {

  //Semester berechnen
  const heute = new Date();

  const jahr = heute.getFullYear();
  const monat = heute.getMonth();

  // Sommersemester
  const sommerJahr = monat >= 9 ? jahr + 1 : jahr;

  // Wintersemester
  const winterJahr = monat === 0 ? jahr : jahr;

  // Aktuelles Semester:
  // April (3) bis August (7) = Sommersemester
  const aktuellesSemester = (monat >= 3 && monat <= 7)
      ? "sose"
      : "wise";

  return (
    <fieldset className="semester-box">
      <legend>Semester</legend>

        <label>
            <input
                type="radio"
                name="semester"
                value={`wise${winterJahr}${winterJahr + 1}`}
                checked={semester === `wise${winterJahr}${winterJahr + 1}`}
                onChange={(e) => setSemester(e.target.value)}
            />
            Nur WiSe {winterJahr}/{winterJahr + 1}
            {aktuellesSemester === "wise" && " (aktuelles Semester)"}
        </label>


        <label>
            <input
                type="radio"
                name="semester"
                value={`sose${sommerJahr}`}
                checked={semester === `sose${sommerJahr}`}
                onChange={(e) => setSemester(e.target.value)}
            />
            Nur SoSe {sommerJahr} 
            {aktuellesSemester === "sose" && " (aktuelles Semester)"}
        </label>

      <label>
        <input
          type="radio"
          name="semester"
          value="jedes"
          checked={semester === "jedes"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Jedes Semester
      </label>

      <label>
        <input
          type="radio"
          name="semester"
          value="wise"
          checked={semester === "wise"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Jedes WiSe
      </label>

      <label>
        <input
          type="radio"
          name="semester"
          value="sose"
          checked={semester === "sose"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Jedes SoSe
      </label>

      <label>
        <input
          type="radio"
          name="semester"
          value="wird"
          checked={semester === "wird"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Wird (vorübergehend oder noch) nicht angeboten
      </label>
    </fieldset>
  );
}

export default Semester;