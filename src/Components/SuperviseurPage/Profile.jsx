import React from "react";
import { Box, Typography, Avatar, Divider, IconButton, Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function Profile({ openP, onclose }) {
  // Récupérer les données du sessionStorage
  const fullName = sessionStorage.getItem("username") || "Utilisateur";
  const email = sessionStorage.getItem("email") || "";
  const clientNom = sessionStorage.getItem("client") || "Client inconnu";
  const role = sessionStorage.getItem("role") || "SUPERVISEUR";

  // Générer les initiales pour l'avatar
  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
      initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        p: 4,
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
        width: "400px",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        border: "1px solid #e0e0e0",
      }}
    >
      <IconButton
        onClick={onclose}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: "#414652",
        }}
      >
        <CloseIcon />
      </IconButton>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 3,
        }}
      >
        {/* Avatar avec initiales */}
        <Avatar
          sx={{
            width: 100,
            height: 100,
            fontSize: 40,
            backgroundColor: "#414652",
            mr: 3,
          }}
        >
          {getInitials(fullName)}
        </Avatar>

        {/* Nom complet et email */}
        <Box>
          <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
            {fullName}
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            {email}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              mt: 1,
              px: 2,
              py: 0.5,
              backgroundColor: "#f0f2f5",
              borderRadius: "4px",
              display: "inline-block",
              color: "#414652",
              fontWeight: 500,
            }}
          >
            {role}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2, borderColor: "#e0e0e0" }} />

      {/* Section Client */}
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="subtitle2"
          sx={{ color: "#64748B", mb: 1, fontWeight: 500 }}
        >
          INFORMATION CLIENT
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            py: 1.5,
            borderBottom: "1px solid #f0f2f5",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Nom du client:
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {clientNom}
          </Typography>
        </Box>
      </Box>

      {/* Section supplémentaire pour d'autres informations */}
      <Box sx={{ mt: 2 }}>
        <Typography
          variant="subtitle2"
          sx={{ color: "#64748B", mb: 1, fontWeight: 500 }}
        >
          AUTRES INFORMATIONS
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            py: 1.5,
            borderBottom: "1px solid #f0f2f5",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Téléphone:
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {sessionStorage.getItem("telephone") || "Non renseigné"}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
