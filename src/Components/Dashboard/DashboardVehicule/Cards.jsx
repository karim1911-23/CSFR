import React, { useEffect, useState } from "react";
import {
  Place as LieuIcon,
  DirectionsCar as MarqueIcon,
  Build as ModeleIcon,
  LocalGasStation as EnergieIcon,
  Category as TypeIcon,
} from "@mui/icons-material";
import { LieuArretService } from "../../../Services/Vehicule/LieuArretService";
import { MarqueService } from "../../../Services/Vehicule/MarqueService";
import { ModeleService } from "../../../Services/Vehicule/ModeleService";
import { EnergieService } from "../../../Services/Vehicule/EnergieService";
import { TypeService } from "../../../Services/Vehicule/TypeService";
import { Box, useMediaQuery, useTheme, Grid } from "@mui/material";

const StatCard = ({ title, value, color, Icon }) => {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        borderTop: `4px solid ${color}`,
        height: "140px",
        width: title==="Types"?"560px":"270px",
        ":hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box>
          <Box
            component="h3"
            sx={{
              margin: 0,
              fontSize: "1rem",
              fontWeight: 500,
              color: "#666",
            }}
          >
            {title}
          </Box>
          <Box
            component="h2"
            sx={{
              margin: "8px 0 0",
              fontSize: "2rem",
              fontWeight: 700,
              color: "#333",
            }}
          >
            {value}
          </Box>
        </Box>
        <Box
          sx={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: color,
            marginLeft: "10px",
          }}
        >
          <Icon fontSize="medium" />
        </Box>
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: "-20px",
          right: "-20px",
          opacity: 0.6,
          color: color,
          zIndex: 0,
          fontSize: "80px",
        }}
      >
        <Icon fontSize="inherit" />
      </Box>
    </Box>
  );
};

export default function Cards() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [stats, setStats] = useState({
    lieuArretService: 0,
    marqueService: 0,
    modeleService: 0,
    energieService: 0,
    typeService: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [lieuCount, marqueCount, modeleCount, energieCount, typeCount] =
          await Promise.all([
            LieuArretService.getcount(),
            MarqueService.getcount(),
            ModeleService.getcount(),
            EnergieService.getcount(),
            TypeService.getcount(),
          ]);
        console.log([
          lieuCount,
          marqueCount,
          modeleCount,
          energieCount,
          typeCount,
        ]);

        setStats({
          lieuArretService: lieuCount,
          marqueService: marqueCount,
          modeleService: modeleCount,
          energieService: energieCount,
          typeService: typeCount,
        });
      } catch (error) {
        console.error("Erreur lors de la récupération des données : ", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const statItems = [
    {
      title: "Lieux d'arrêt",
      value: loading ? "--" : stats.lieuArretService,
      color: "#4CAF50",
      Icon: LieuIcon,
    },
    {
      title: "Marques",
      value: loading ? "--" : stats.marqueService,
      color: "#FF4081",
      Icon: MarqueIcon,
    },
    {
      title: "Modèles",
      value: loading ? "--" : stats.modeleService,
      color: "#2196F3",
      Icon: ModeleIcon,
    },
    {
      title: "Énergies",
      value: loading ? "--" : stats.energieService,
      color: "#FFC107",
      Icon: EnergieIcon,
    },
    {
      title: "Types",
      value: loading ? "--" : stats.typeService,
      color: "#9C27B0",
      Icon: TypeIcon,
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        padding: "10px",
        boxSizing: "border-box",
      }}
    >
      <Grid container spacing={2}>
        {/* Première ligne - 3 cartes */}
        <Grid item xs={12}>
          <Grid container spacing={2} justifyContent="center">
            {statItems.slice(0, 3).map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} key={`first-${index}`}>
                <StatCard
                  title={stat.title}
                  value={stat.value}
                  color={stat.color}
                  Icon={stat.Icon}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Deuxième ligne - 2 cartes */}
        <Grid item xs={12}>
          <Grid container spacing={2} justifyContent="center">
            {statItems.slice(3).map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} key={`second-${index}`}>
                <StatCard
                  title={stat.title}
                  value={stat.value}
                  color={stat.color}
                  Icon={stat.Icon}
                />
              </Grid>
            ))}
            {/* Espace vide pour centrer les 2 cartes */}
            {!isSmallScreen && (
              <Grid item xs={12} sm={6} md={4} sx={{ visibility: "hidden" }}>
                <Box sx={{ height: "140px" }} />
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
