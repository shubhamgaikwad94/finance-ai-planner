import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import RiskAssessment from "./pages/RiskAssessment";
import Goals from "./pages/Goals";
import Analysis from "./pages/Analysis";
import Plans from "./pages/Plans";
import ComparePlans from "./pages/ComparePlans";
import SelectedPlan from "./pages/SelectedPlan";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            LANDING PAGE
        ========================== */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* =========================
            AUTHENTICATION
        ========================== */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* =========================
            FINANCIAL PROFILE
        ========================== */}
        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* =========================
            RISK ASSESSMENT
        ========================== */}
        <Route
          path="/risk"
          element={<RiskAssessment />}
        />

        {/* =========================
            FINANCIAL GOALS
        ========================== */}
        <Route
          path="/goals"
          element={<Goals />}
        />

        {/* =========================
            FINANCIAL ANALYSIS
        ========================== */}
        <Route
          path="/analysis"
          element={<Analysis />}
        />

        {/* =========================
            FINANCIAL PLANS
        ========================== */}
        <Route
          path="/plans"
          element={<Plans />}
        />

        {/* =========================
            COMPARE PLANS
        ========================== */}
        <Route
          path="/compare"
          element={<ComparePlans />}
        />

        {/* =========================
            SELECTED PLAN
        ========================== */}
        <Route
          path="/selected-plan"
          element={<SelectedPlan />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;