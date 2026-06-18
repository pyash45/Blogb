// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Register   from "./pages/Register";
import Login      from "./pages/Login";
import VerifyEmail from "./pages/VerifyEmail";
import Dashboard  from "./pages/Dashboard";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"              element={<Navigate to="/login" replace />} />
          <Route path="/register"      element={<Register />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/verify-email"  element={<VerifyEmail />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}