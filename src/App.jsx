import React from "react";
import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginForm from "./Components/Login/LoginForm";
import DashboardRouter from "./DashboardRouter";
import Login from "./Pages/Login";
import Home from "./Pages/Superviseur/Home";


export default function App() {
  return (
    <div>
      <Routes>
{/*         <Route path="/" element={<Navigate to={"/login"} />} />
 */}        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cs/*" element={<DashboardRouter />} />
      </Routes>
    </div>
  );
}
