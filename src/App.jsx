import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/home/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Donate from "./pages/Donate";
import SmallHelps from "./pages/SmallHelps";
import VolunteerOpportunities from "./components/smallhelps/VolunteerOpportunities";
import DisasterDetails from "./components/donate/DisasterDetails"; 
import RequestHelp from "./pages/RequestHelp";
import HelpRequests from "./pages/HelpRequests";
import HelpRequestDetails from "./pages/HelpRequestDetails";
import HowItWorks from "./components/home/HowItWorks";


function App() {
  return (
    <Router>
      {/* Navbar stays on top for all pages */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/small-helps" element={<SmallHelps />} />
        <Route
          path="/volunteer-opportunities"
          element={<VolunteerOpportunities />}
        />
        <Route path="/request-help" element={<RequestHelp />} />
        <Route path="/help-requests" element={<HelpRequests />} />
        {/* 🔥 THIS CONNECTS YOUR DISASTER FLOW */}
        <Route path="/disaster/:id" element={<DisasterDetails />} />
        <Route path="/help-request/:id" element={<HelpRequestDetails />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Routes>
    </Router>
  );
}

export default App;
