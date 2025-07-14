import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SuperviseurContext from "./Contexts/SuperviseurContext";
import DashboardPage from "./Pages/DashboardPage";
import Dashboard from "./Pages/Dashboard";
import Superviseur from "./Pages/Superviseur";
import Client from "./Pages/Client";
import Vehicule from "./Pages/Vehicule";
import Setting from "./Pages/Setting";
import CollaborateurContext from "./Contexts/CollaborateurContext";
import { ToastProvider } from "./Contexts/ToastContext";

export default function DashboardRouter() {
  return (
    <>
      <ToastProvider>
        <SuperviseurContext>
          <CollaborateurContext>
            <Routes>
              <Route path="/" element={<Dashboard />}>
                <Route
                  index
                  element={<Navigate to="/cs/dashboard" replace />}
                />
                <Route path="/account" element={<Superviseur />} />
                <Route path="/client" element={<Client />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/vehicule" element={<Vehicule />} />
                <Route path="/collaborateurs" element={<>Collab</>} />
                <Route path="/affectation" element={<>affectation</>} />
                <Route path="/parametre" element={<Setting />} />
              </Route>
            </Routes>
          </CollaborateurContext>
        </SuperviseurContext>
      </ToastProvider>
    </>
  );
}
