import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashborad from "./components/Dashborad";
import Tableaude from "./components/Tableaude";
import Modules from "./components/Modules";
import Affectations from "./components/Affectations";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashborad />} />
        <Route path="/tableaude" element={<Tableaude />} />
        <Route path="/modules" element={<Modules />} />
        <Route path="/affectations" element={<Affectations />} />
      </Routes>
    </Router>
  );
}

export default App;
