import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import TrainerDashboard from "./components/TrainerDashboard";
import StudentDashboard from "./components/student/StudentDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/trainer/*" element={<TrainerDashboard />} />
      <Route path="/student/*" element={<StudentDashboard />} />
    </Routes>
  );
}

export default App;
