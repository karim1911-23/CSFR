import React, { useEffect } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import SuperviseurContext from "./Contexts/SuperviseurContext";
import DashboardPage from "./Pages/DashboardPage";
import Dashboard from "./Pages/Dashboard";
import Superviseur from "./Pages/Superviseur";
import Client from "./Pages/Client";
import Vehicule from "./Pages/Vehicule";
import Setting from "./Pages/Setting";
import CollaborateurContext from "./Contexts/CollaborateurContext";
import { ToastProvider } from "./Contexts/ToastContext";
import VehiculeContext from "./Contexts/VehiculeContext";
import ClientContexte from "./Contexts/ClientContexte";
import Collaborateur from "./Pages/Collaborateur";
import CollaborateurPageProvider from "./Contexts/CollaborateurPage";
import Remorques from "./Pages/Remorques";
import Remorque from "./Pages/Remorques";
import RemorqueContexte from "./Contexts/RemorqueContexte";
import VehiculePageContexte from "./Contexts/VehiculePageContexte";
import RegionContexte from "./Contexts/RegionContexte";
import { HabillageContexte } from "./Contexts/HabillageContexte";
import Notification from "./Pages/Notification";
import { NotificationContext } from "./Contexts/NotificationContexte";
import Affectation from "./Pages/Affectation";
import AffectationContexte from "./Contexts/AffectationContexte";
import DashboardContext, { useDashboard } from "./Contexts/DashboardContext";

export default function DashboardRouter() {
  /*  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      navigate("/cs/dashboard");
    }
  }, []); */
  const { tabs, settabs } = useDashboard();
  const location = useLocation();

  if (location.pathname === "/cs/dashboard") {
    settabs(true);
  }else{
    settabs(false);

  }
  return (
    <>
        <ToastProvider>
          <SuperviseurContext>
            <CollaborateurContext>
              <VehiculeContext>
                <RegionContexte>
                  <ClientContexte>
                    <CollaborateurPageProvider>
                      <RemorqueContexte>
                        <VehiculePageContexte>
                          <NotificationContext>
                            <AffectationContexte>
                              <Routes>
                                <Route path="/" element={<Dashboard />}>
                                  <Route
                                    index
                                    element={
                                      <Navigate to="/cs/dashboard" replace />
                                    }
                                  />
                                  <Route
                                    path="/account"
                                    element={<Superviseur />}
                                  />
                                  <Route path="/client" element={<Client />} />
                                  <Route
                                    path="/dashboard"
                                    element={<DashboardPage />}
                                  />
                                  <Route
                                    path="/remorques"
                                    element={<Remorque />}
                                  />
                                  <Route
                                    path="/vehicule"
                                    element={<Vehicule />}
                                  />
                                  <Route
                                    path="/collaborateurs"
                                    element={<Collaborateur />}
                                  />
                                  <Route
                                    path="/affectation"
                                    element={<Affectation />}
                                  />
                                  <Route
                                    path="/parametre"
                                    element={<Setting />}
                                  />
                                  <Route
                                    path="/notification"
                                    element={<Notification />}
                                  />
                                </Route>
                              </Routes>
                            </AffectationContexte>
                          </NotificationContext>
                        </VehiculePageContexte>
                      </RemorqueContexte>
                    </CollaborateurPageProvider>
                  </ClientContexte>
                </RegionContexte>
              </VehiculeContext>
            </CollaborateurContext>
          </SuperviseurContext>
        </ToastProvider>
    </>
  );
}
