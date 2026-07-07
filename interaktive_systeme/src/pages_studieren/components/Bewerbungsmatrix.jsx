import "../../BewerbungsDetail/data/mockModules.js";
import "../../BewerbungsDetail/data/mockBewerbungen.js";
import "../../BewerbungsDetail/data/mockVertiefungen.js";
import { mockVertiefungen } from "../../BewerbungsDetail/data/mockVertiefungen.js";

function VertiefungsTabelle({ titel, daten }) {
  return (
    <section className="status-box">
      <h2>{titel}</h2>

      <table>
        <tbody>
          {daten.map((vertiefung) => (
            <tr key={vertiefung.id}>
              <td>{vertiefung.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}


function Bewerbungsmatrix() {
      const offen = mockVertiefungen.filter((v) => v.status === "offen");
  const spaeter = mockVertiefungen.filter((v) => v.status === "spaeter");
  const bestanden = mockVertiefungen.filter((v) => v.status === "bestanden");

  return (
    <div className="status-layout">
      <VertiefungsTabelle titel="Status: offen" daten={offen} />

      <div className="rechte-spalte">
        <VertiefungsTabelle titel="Status: später" daten={spaeter} />
        <VertiefungsTabelle titel="Status: bestanden" daten={bestanden} />
      </div>
    </div>
  );
}

export default Bewerbungsmatrix;