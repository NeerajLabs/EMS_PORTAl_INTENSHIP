import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages (NEW)
import LandingPage from "./pages/LandingPage";
import RecordsPage from "./pages/RecordsPage";
import HelpPage from "./pages/HelpPage";

// Components (USED inside RecordsPage)
import AddEmployee from "./components/AddEmployee";
import UpdateEmployee from "./components/UpdateEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page (FIRST SCREEN) */}
        <Route path="/" element={<LandingPage />} />

        {/* Records Page */}
        <Route path="/records" element={<RecordsPage />} />

        {/* Help Page */}
        <Route path="/help" element={<HelpPage />} />
<Route path="/update/:id" element={<UpdateEmployee />} />
        {/* Optional Routes */}
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/update" element={<UpdateEmployee />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;