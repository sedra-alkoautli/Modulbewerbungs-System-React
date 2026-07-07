import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Start from "./pages/Start";
import NewModule from "./pages/NewModule";
import ErstellteModule from "./pages/ErstellteModule";
import Bewerbungen from "./pages/Bewerbungen";
import StartStudierende from "./pages_studieren/StartStudierende"
import StartSeite from "./StartSeite"; 
import Overview from './pages_studieren/Overview/Overview';
import { AngeboteProvider } from './pages_studieren/contexts/angeboteContexts';
import BewerbungsDetail from "./BewerbungsDetail/BewerbungsDetail";
import { mockBewerbungen } from "./BewerbungsDetail/data/mockBewerbungen.js";
import "./App.css";

function App() {
  const [bewerbungen, setBewerbungen] =
    useState(mockBewerbungen);


  function bewerbungAktualisieren(
    id,
    feld,
    wert
  ) {
    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.map((bewerbung) =>
        bewerbung.id === id
          ? {
              ...bewerbung,
              [feld]: wert,
            }
          : bewerbung
      )
    );
  }


  function bewerbungLoeschen(id) {
    setBewerbungen((alteBewerbungen) =>
      alteBewerbungen.filter(
        (bewerbung) =>
          bewerbung.id !== id
      )
    );
  }
  function bewerbungHinzufuegen(neueBewerbung){
  setBewerbungen(
    (alte) => [
      ...alte,
      neueBewerbung
    ]
  );
}
  return (
    <BrowserRouter>
      <AngeboteProvider>
        <Routes>
          <Route path="/" element={<StartSeite />} />
          <Route path="/StartStudierende" element={<StartStudierende />} />
          <Route path="/Start" element={<Start />} />
          <Route path="/Overview"
          element={
            <Overview
              bewerbungen={bewerbungen}
            />
          }
          />
          <Route path="/newModule" element={<NewModule />} />
          <Route path="/newModule/:id" element={<NewModule />} />
          <Route path="/erstellteModule" element={<ErstellteModule />} />
          <Route path="/bewerbungen/:id" element={<Bewerbungen />} />
          <Route path="/BewerbungsDetail"
          element={
          <BewerbungsDetail
            bewerbungen={bewerbungen}
            onHinzufuegen={bewerbungHinzufuegen}
            onAktualisieren={bewerbungAktualisieren}
            onLoeschen={bewerbungLoeschen}
          />
          }
          />
              
        </Routes>
      </AngeboteProvider>
    </BrowserRouter>
  );

}

export default App;