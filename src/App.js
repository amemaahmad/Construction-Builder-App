import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./Components/LandingPage";
import Login from "./Components/Login";
import Register from "./Components/Register";

import AdminDashboard from "./Components/dashboards/AdminDashboard";
import ManagerDashboard from "./Components/dashboards/ManagerDashboard";
import EngineerDashboard from "./Components/dashboards/EngineerDashboard";
import ClientDashboard from "./Components/dashboards/ClientDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/engineer" element={<EngineerDashboard />} />
        <Route path="/client" element={<ClientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
