import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import SavedCourses from "./pages/SavedCourses";
import MyLearning from "./pages/MyLearning";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
  import "./styles/main.css";

import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();

  // Apply dark mode to body
  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  // Load currentUser and token from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const token = localStorage.getItem("token");
    if (user && token) {
      setCurrentUser(user);
    }
  }, []);

  // Function to handle login/signup
  const handleAuth = (user) => {
    setCurrentUser(user);
  };

  // Function to handle logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  const showNavbar = currentUser && location.pathname !== "/login";

  return (
    <>
      {showNavbar && <Navbar toggleTheme={() => setDark(!dark)} handleLogout={handleLogout} />}

      <Routes>
        <Route path="/login" element={<Login onAuth={handleAuth} />} />
        <Route path="/" element={currentUser ? <Home /> : <Navigate to="/login" />} />
        <Route path="/courses" element={currentUser ? <Courses /> : <Navigate to="/login" />} />
        <Route path="/course/:id" element={currentUser ? <CourseDetails /> : <Navigate to="/login" />} />
        <Route path="/saved" element={currentUser ? <SavedCourses /> : <Navigate to="/login" />} />
        <Route path="/my-learning" element={currentUser ? <MyLearning /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;


