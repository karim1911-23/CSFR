import React, { useEffect, useState } from "react";
import { Box, Typography, useTheme, Grid } from "@mui/material";
import { DirectionsCar as CarIcon } from "@mui/icons-material";
import { VehiculeService } from "../../../Services/VehiculeService";

const StatCard = ({ title, value, color, Icon, large = false }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.paper,
        borderRadius: 2,
        p: 3,
        boxShadow: 1,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        borderTop: `4px solid #304F54`,
        height: large ? 300 : 140,
        width: large ? "360px" : "270px",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 3,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: large ? "column" : "row",
          justifyContent: "space-between",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box>
          <Typography variant="subtitle1" color="text.secondary">
            {title}
          </Typography>
          <Typography
            variant={large ? "h2" : "h4"}
            fontWeight={700}
            color="text.primary"
          >
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: large ? 80 : 50,
            height: large ? 80 : 50,
            borderRadius: "50%",
            backgroundColor: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: color,
            ml: large ? 0 : 1,
            mt: large ? 2 : 0,
            alignSelf: large ? "flex-start" : "auto",
          }}
        >
          <Icon fontSize={large ? "large" : "medium"} />
        </Box>
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: -20,
          right: -20,
          opacity: 0.6,
          color: color,
          zIndex: 0,
          fontSize: large ? "120px" : "80px",
        }}
      >
        <Icon fontSize="inherit" />
      </Box>
    </Box>
  );
};

export default function CardVehicule() {
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const vehicules = await VehiculeService.getcount();
        setStats(vehicules);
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
      title: "Véhicules",
      value: loading ? "--" : stats,
      color: theme.palette.primary.main,
      Icon: CarIcon,
      large: true,
    },
  ];

  return (
    <Box sx={{ width: "100%", p: 2, boxSizing: "border-box" }}>
      <Grid container spacing={2}>
        {/* Grande carte */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Véhicules"
            value={loading ? "--" : stats}
            color={theme.palette.primary.main}
            Icon={CarIcon}
            large
          />
        </Grid>

        {/* Autres cartes (actuellement vide) */}
        <Grid item xs={12} sm={6} md={9}>
          <Grid container spacing={2}>
            {statItems.slice(1).map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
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
      </Grid>
    </Box>
  );
}
