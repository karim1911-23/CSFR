import React from "react";
import { useDashboard } from "../Contexts/DashboardContext";
import Cards from "../Components/Dashboard/Cards";
import { Typography, Box, useTheme } from "@mui/material";
import DashboardHome from "../Components/Dashboard/DashboardHome";
import DashboardCollabolateur from "../Components/Dashboard/DashboardCollabolateur/DashboardCollabolateur";
import DashboardVehicule from "../Components/Dashboard/DashboardVehicule/DashboardVehicule";

export default function DashboardPage() {
  const { valueT } = useDashboard();
  const theme = useTheme();
  const username = sessionStorage.getItem("username");

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        width: "100%",
        minHeight: "100vh",
        padding: theme.spacing(4),
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
          color: theme.palette.text.primary,
          marginBottom: theme.spacing(4),
          fontWeight: 500,
        }}
      >
        Bienvenue, {username}
      </Typography>

      <Box
        sx={{
          width: "100%",
          height: "100%",
        }}
      >
        {valueT === 0 && <DashboardHome />}
        {valueT === 1 && <DashboardCollabolateur />}
        {valueT === 2 && <DashboardVehicule />}
      </Box>
    </Box>
  );
}
