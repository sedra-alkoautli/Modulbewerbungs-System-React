import WahlangebotCard from "../components/WahlangebotCard";
import WahlangeboteListe from "../components/WahlangeboteListe";
import { useNavigate } from "react-router-dom";
import {useState, useEffect} from "react";
import Bewerbungsdashboard from "../components/Bewerbungsdashboard";

function Overview() {

  const navigate = useNavigate();
  
  return (
    <>
      <Bewerbungsdashboard />
      <WahlangeboteListe />
      <button
          className="landing-button"
          onClick={() => navigate("/BewerbungsDetail")}
      >
            Bewerbungsdetails
      </button>
      <button onClick={() => navigate("/")}>
          Zurück zum Hauptmenü
      </button>
    </>
  );
}

export default Overview;