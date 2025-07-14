import { Avatar, Modal } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import React, { useState } from "react";
import ManagementProfile from "./ProfileSetting/ManagementProfile";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Link } from "react-router-dom";
export default function Header() {
  const [profil, setProfile] = useState(false);
  return (
    <div style={{ display: "flex" }}>
      <NotificationsIcon
        style={{ marginRight: "12px", marginTop: "12px", fontSize: "30px" }}
      />
      <Link to="/cs/parametre">
        <SettingsIcon
          style={{ marginRight: "12px", marginTop: "12px", fontSize: "30px" }}
        />
      </Link>
      <Avatar
        style={{
          width: "35px",
          height: "35px",
          marginTop: "10px",
          marginRight: "10px",
          cursor: "pointer",
        }}
        onClick={() => setProfile(true)}
        sx={{ bgcolor: deepOrange[500] }}
      >
        {sessionStorage.getItem("name")}
      </Avatar>
      ;
      <div>
        <ManagementProfile profil={profil} setProfil={setProfile} />
      </div>
    </div>
  );
}
