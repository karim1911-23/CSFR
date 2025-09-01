import React from "react";
import { Box, Divider, Modal } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import Profile from "./Profile";
import { useNavigate } from "react-router-dom";

export default function ModalProfile({ open, onclose }) {
  const [openProfile, setOpenProfile] = React.useState(false);

  const handleOpenProfile = () => setOpenProfile(true);
  const handleCloseProfile = () => setOpenProfile(false);
  const navigate = useNavigate();
  const logout = () => {
    sessionStorage.clear();
    navigate("/login");
  };
  return (
    <>
      {/* Petit menu */}
      <Box
        sx={{
          width: 250,
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(65, 70, 82, 0.15)",
          position: "absolute",
          top: open ? "10%" : "-500%",
          right: "1%",
          border: "1px solid #e5e7eb",
          zIndex: 1000,
          transition: "top 0.3s ease",
        }}
      >
        <CloseIcon
          onClick={onclose}
          style={{
            alignSelf: "flex-end",
            cursor: "pointer",
            color: "#414652",
            marginBottom: "8px",
          }}
        />

        {/* Profile Button */}
        <div
          onClick={() => {
            handleOpenProfile();
            onclose();
          }}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 12px",
            borderRadius: "6px",
            marginBottom: "8px",
            cursor: "pointer",
            backgroundColor: "#f5f6f8",
            color: "#414652",
          }}
        >
          <AccountCircleIcon style={{ marginRight: "12px" }} />
          <span style={{ fontSize: "14px", fontWeight: 500 }}>Profil</span>
        </div>

        {/* Logout Button */}
        <div
          onClick={() => logout()}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 12px",
            borderRadius: "6px",
            marginBottom: "8px",
            cursor: "pointer",
            backgroundColor: "#fef2f2",
            color: "#dc2626",
          }}
        >
          <LogoutIcon style={{ marginRight: "12px" }} />
          <span style={{ fontSize: "14px", fontWeight: 500 }}>Déconnexion</span>
        </div>

        <Divider sx={{ my: 2, borderColor: "#e5e7eb" }} />

        {/* Copyright */}
        <div
          style={{
            fontSize: "12px",
            color: "#6b7280",
            textAlign: "center",
            marginTop: "8px",
          }}
        >
          © 2025 Comptoir Service
        </div>
      </Box>

      {/* Modal pour le Profile */}
      <Modal open={openProfile} onClose={handleCloseProfile}>
        <Profile openP={openProfile} onclose={handleCloseProfile} />
      </Modal>
    </>
  );
}
