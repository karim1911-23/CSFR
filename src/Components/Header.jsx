import { Avatar, IconButton, Badge } from "@mui/material";
import { deepOrange, grey } from "@mui/material/colors";
import React, { useEffect, useState } from "react";
import ManagementProfile from "./ProfileSetting/ManagementProfile";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Link, useNavigate } from "react-router-dom";
import { connectWebSocket, disconnectWebSocket } from "../utils/WebSocket";
import NotificationAlert from "./SuperviseurPage/NotificationAlert";
import { SuperviseurService } from "../Services/SuperviseurService";
import { useNotification } from "../Contexts/NotificationContexte";

export default function Header() {
  const [profil, setProfile] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [superviseur, setSuperviseur] = useState(null);
  const [id, setId] = useState(null);
  const navigate = useNavigate();
  const { show, setShow, notificationId, setNotificationId, dataS, setdataS } =
    useNotification();

  // Connexion WebSocket au montage
  useEffect(() => {
    connectWebSocket((message) => {
      const data = JSON.parse(message);
      setNotificationId(data.id);
      setdataS(dataS + 1);

      if (data?.superviseur?.id) {
        console.log("Message reçu :", data.superviseur);
        setId(data.superviseur.id);
        setOpenAlert(true); // Ouvre l'alerte automatiquement
      }
    });

    return () => {
      disconnectWebSocket();
    };
  }, []);

  // Quand l'ID change, on va chercher le superviseur
  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const res = await SuperviseurService.getById(id);
          setSuperviseur(res);
        } catch (error) {
          console.error("Erreur récupération superviseur :", error);
        }
      })();
    }
  }, [id]);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {/* Badge de notification */}
      <Link to="/cs/notification">
        {" "}
        <IconButton size="small">
          <Badge badgeContent={openAlert ? 1 : 0} color="error">
            <NotificationsIcon sx={{ color: grey[800], fontSize: 26 }} />
          </Badge>
        </IconButton>
      </Link>

      {/* Icône réglages */}
      <Link to="/cs/parametre">
        <IconButton size="small">
          <SettingsIcon sx={{ color: grey[800], fontSize: 26 }} />
        </IconButton>
      </Link>

      {/* Avatar */}
      <IconButton size="small" onClick={() => setProfile(true)}>
        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: deepOrange[500],
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          {(sessionStorage.getItem("name") || "").charAt(0).toUpperCase()}
        </Avatar>
      </IconButton>

      {/* Modal profil */}
      <ManagementProfile profil={profil} setProfil={setProfile} />

      {/* NotificationAlert */}
      <NotificationAlert
        open={openAlert}
        onClose={() => setOpenAlert(false)}
        onView={() => {
          navigate("/cs/notification");
          setOpenAlert(false);
          setShow(true);
        }}
        message={`Nouvelles images du ${superviseur?.nom || "Superviseur"}`}
        severity="warning"
      />
    </div>
  );
}
