import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Welcome from "./pages/Welcome";
import BodyPartSelection from "./pages/BodyPartSelection";
import SubRegionSelection from "./pages/SubRegionSelection";
import LesionCharacteristics from "./pages/LesionCharacteristics";
import Results from "./pages/Results";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/body-part" element={<BodyPartSelection />} />
          <Route path="/subregion" element={<SubRegionSelection />} />
          <Route path="/lesion-characteristics" element={<LesionCharacteristics />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
