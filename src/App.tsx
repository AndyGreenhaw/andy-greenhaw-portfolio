import { Routes, Route } from 'react-router-dom';

import Home from './pages/HomePage';
import EducationExperience from './pages/EducationExperience';
import LitigationExperience from './pages/LitigationExperience';
import MilitaryExperience from './pages/MilitaryExperience';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/experience/education-experience"
        element={<EducationExperience />}
      />

      <Route
        path="/experience/litigation-experience"
        element={<LitigationExperience />}
      />

      <Route
        path="/experience/military-experience"
        element={<MilitaryExperience />}
      />
    </Routes>
  );
}

export default App;