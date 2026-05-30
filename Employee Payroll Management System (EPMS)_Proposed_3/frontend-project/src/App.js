import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import Employee from "./Employee";
import Department from "./Department";
import Salary from "./Salary";
import Report from "./Report";

// ✅ Footer component
function Footer() {
  return (
    <footer className="bg-gray-700 text-white text-center py-3 mt-auto">
      <p>© 2026 PayMaster Ltd - Rubavu District, Rwanda</p>
    </footer>
  );
}

// ✅ Protected Route component
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    // redirect to login if not authenticated
    window.location.href = "/";
    return null;
  }
  return children;
}

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));

  // ✅ Logout handler
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUsername(null);
    window.location.href = "/"; // redirect to login
  };

  return (
    <BrowserRouter>

      {/* NAVBAR */}
      {token && (
        <nav className="bg-blue-400 text-white px-8 py-2 flex justify-between items-center">
          <h1 className="font-bold">PayMaster Ltd EPMS Portal</h1>

          <div className="space-x-4">
            <Link to="/home">Home</Link>
            <Link to="/employee">Employee</Link>
            <Link to="/department">Department</Link>
            <Link to="/salary">Salary</Link>
            <Link to="/report">Report</Link>
          </div>

          <div className="space-x-3">
            <span>Welcome {username}</span>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      {/* PAGE CONTENT */}
      <div className="min-h-screen flex flex-col">

        <div className="flex-grow">
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Login setToken={setToken} setUsername={setUsername} />} />
            <Route path="/signup" element={<Signup />} />

            {/* PROTECTED ROUTES */}
            <Route path="/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/employee" element={
              <ProtectedRoute>
                <Employee />
              </ProtectedRoute>
            } />
            <Route path="/department" element={
              <ProtectedRoute>
                <Department />
              </ProtectedRoute>
            } />
            <Route path="/salary" element={
              <ProtectedRoute>
                <Salary />
              </ProtectedRoute>
            } />
            <Route path="/report" element={
              <ProtectedRoute>
                <Report />
              </ProtectedRoute>
            } />
          </Routes>
        </div>

        {/* GLOBAL FOOTER */}
        {token && <Footer />}

      </div>

    </BrowserRouter>
  );
}

export default App;