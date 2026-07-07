import './WahlangeboteListe.css';
import { useState } from "react";
import WahlangebotCard from "./WahlangebotCard";
import { angebote } from "../data/mockData";

function WahlangeboteListe() {
    // const [state, funktion to update state]
    const [searchQuery, setSearchQuery] = useState("");


    const handleSearch = (e) => {
    e.preventDefault()
    alert(searchQuery)
    }

  return <div className="WahlangeboteListe">
    <form onSubmit={handleSearch} className="search-form">
      <input 
        type="text" 
        placeholder="Angebot suchen..." 
        className="search-input"
        value={searchQuery}
        //onChange={(take whatever the input is) => set our state equal to that}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button type="submit" className="search-button">Suchen</button>
    </form>
    <div className="angebote-liste">
      {angebote.map((angebot) => 
        angebot.name.toLowerCase().includes(searchQuery.toLowerCase()) && (
          <WahlangebotCard angebot={angebot} key={angebot.id}/>
      ))}
    </div>
  </div>
}
export default WahlangeboteListe;

