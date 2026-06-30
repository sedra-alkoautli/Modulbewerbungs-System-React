import { BrowserRouter, Routes, Route } from "react-router-dom";
import Start from "./pages/Start";
import NewModule from "./pages/NewModule";
import ErstellteModule from "./pages/ErstellteModule";
import Bewerbungen from "./pages/Bewerbungen";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/newModule" element={<NewModule />} />
        <Route path="/newModule/:id" element={<NewModule />} />
        <Route path="/erstellteModule" element={<ErstellteModule />} />
        <Route path="/bewerbungen/:id" element={<Bewerbungen />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;