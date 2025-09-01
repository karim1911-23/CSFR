import React from "react";
import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginForm from "./Components/Login/LoginForm";
import DashboardRouter from "./DashboardRouter";
import Login from "./Pages/Login";
import Home from "./Pages/Superviseur/Home";
import SuperviseurPage from "./Pages/Superviseur/SuperviseurPage";
import { HabillageContexte } from "./Contexts/HabillageContexte";
import { ToastProvider } from "./Contexts/ToastContext";
import DashboardContext from "./Contexts/DashboardContext";

export default function App() {
  return (
    <div>
      <DashboardContext>
        <ToastProvider>
          <HabillageContexte>
            <Routes>
              {/*         <Route path="/" element={<Navigate to={"/login"} />} />
               */}{" "}
              <Route path="/" element={<Navigate to={"/login"} />} />
              <Route path="/login" element={<Login />} />
              <Route path="/superviseur" element={<SuperviseurPage />} />
              <Route path="/cs/*" element={<DashboardRouter />} />
            </Routes>
          </HabillageContexte>
        </ToastProvider>
      </DashboardContext>
    </div>
  );
}
