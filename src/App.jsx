import { Routes, Route } from "react-router-dom";
import LandingScreen from "./pages/LandingScreen";
import LoginScreen from "./pages/LoginScreen";
import SignupScreen from "./pages/SignupScreen";
import Profile from "./pages/Profile";
import "./App.css";

function App() {
  return (
      <Routes>
        <Route path="/" element={<LandingScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<SignupScreen />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
  );
}

export default App;