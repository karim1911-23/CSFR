import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SuperviseurContext from "./Contexts/SuperviseurContext";
import DashboardPage from "./Pages/DashboardPage";
import Dashboard from "./Pages/Dashboard";
import Superviseur from "./Pages/Superviseur";

export default function DashboardRouter() {
  return (
    <>
      <SuperviseurContext>
        <Routes>
          <Route path="/" element={<Dashboard />}>
            <Route index element={<Navigate to="/cs/dashboard" replace />} />
            <Route path="/account" element={<Superviseur />} />
            <Route path="/client" element={<>profile</>} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
        </Routes>
      </SuperviseurContext>
    </>
  );
}
