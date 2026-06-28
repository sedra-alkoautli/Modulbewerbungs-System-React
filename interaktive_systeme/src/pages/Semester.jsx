import "./Bewerbungsmodalitaeten.css";

function Semester({ semester, setSemester }) {
  return (
    <fieldset className="semester-box">
      <legend>Semester</legend>

      <label>
        <input
          type="radio"
          name="semester"
          value="wise2627"
          checked={semester === "wise2627"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Nur WiSe 2026/2027
      </label>

     <label>
        <input
          type="radio"
          name="semester"
          value="sose2026"
          checked={semester === "sose2026"}
          onChange={(e) => setSemester(e.target.value)}
        />
        Nur SoSe 2026 (dieses Semester)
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