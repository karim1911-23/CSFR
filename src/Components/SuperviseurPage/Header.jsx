import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  IconButton,
  Tooltip,
  useTheme,
  styled,
} from "@mui/material";
import ModalProfile from "./ModalProfile";
import { SuperviseurService } from "../../Services/SuperviseurService";

const StyledHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(1, 2),
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
  height: 64,
}));

const Logo = styled("img")({
  height: 40,
  width: "auto",
  maxWidth: 120,
  objectFit: "contain",
  marginLeft: "16px",
});

export default function Header() {
  const [open, setOpen] = useState(false);
  const [client, setClient] = useState(null);
  const theme = useTheme();
  const username = sessionStorage.getItem("username") || "Superviseur";
  const initials = username.charAt(0).toUpperCase();

  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const userId = sessionStorage.getItem("userId");
        if (userId) {
          const res = await SuperviseurService.getById(userId);
          setClient(res.client);
        }
      } catch (error) {
        console.error("Error fetching client data:", error);
      }
    };

    fetchClientData();
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <StyledHeader>
        <Logo
          src={
            client?.logo
              ? `http://localhost:8080/api/adminuser/files/image/${client.logo}`
              : "/default-logo.png"
          }
          alt="Company Logo"
          onError={(e) => {
            e.target.src = "/default-logo.png";
          }}
        />

        <Tooltip title="Profil" arrow>
          <IconButton onClick={handleOpen} sx={{ p: 0 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                "&:hover": {
                  transform: "scale(1.1)",
                  transition: "transform 0.3s",
                },
              }}
            >
              {initials}
            </Avatar>
          </IconButton>
        </Tooltip>
      </StyledHeader>

      <ModalProfile open={open} onclose={handleClose} />
    </>
  );
}
