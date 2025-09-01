import React from "react";
import Cards from "./Cards";
import { useTheme } from "@mui/material";
import VehiculeRecent from "./VehiculeRecent";
import CollaborateurRecent from "./CollaborateurRecent";
import ClientRecent from "./ClientRecent";
import ThreeCategoryPieChart from "./ThreeCategoryPieChart";

export default function DashboardHome() {
  const theme = useTheme();

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <div
        style={{
          backgroundColor: theme.palette.background.paper,
          borderRadius: theme.shape.borderRadius,
          boxShadow: theme.shadows[1],
          padding: theme.spacing(3),
        }}
      >
        <Cards />
      </div>
      <div
        style={{
          width: "100%",
          margin: "0 auto",
          display: "flex",
          marginTop: "10px",
        }}
      >
        <div style={{ width: "48%", marginLeft: "12px" }}>
          <VehiculeRecent />
        </div>
        <div style={{ width: "48%", marginLeft: "24px" }}>
          <CollaborateurRecent />
        </div>
      </div>
      <div
        style={{
          width: "100%",
          margin: "0 auto",
          display: "flex",
          marginTop: "10px",
        }}
      >
        <div style={{ width: "48%", marginLeft: "12px" }}>
          <ClientRecent />
        </div>
        <div
          style={{
            width: "48%",
            marginLeft: "24px",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[2],
            padding: theme.spacing(3),
          }}
        >
          <ThreeCategoryPieChart />{" "}
        </div>
      </div>
    </div>
  );
}
