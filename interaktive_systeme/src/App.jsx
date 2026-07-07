import { BrowserRouter, Routes, Route } from "react-router-dom";
import Start from "./pages/Start";
import NewModule from "./pages/NewModule";
import ErstellteModule from "./pages/ErstellteModule";
import Bewerbungen from "./pages/Bewerbungen";
import StartStudierende from "./pages_studieren/StartStudierende"
import StartSeite from "./StartSeite"; 
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartSeite />} />
        <Route path="/StartStudierende" element={<StartStudierende />} />
        <Route path="/Start" element={<Start />} />
        <Route path="/newModule" element={<NewModule />} />
        <Route path="/newModule/:id" element={<NewModule />} />
        <Route path="/erstellteModule" element={<ErstellteModule />} />
        <Route path="/bewerbungen/:id" element={<Bewerbungen />}/>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;