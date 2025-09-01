import React, { useEffect, useState } from "react";
import {
  Box,
  CircularProgress,
  Typography,
  useTheme,
  Grid,
} from "@mui/material";
import {
  Person as PersonIcon,
  Groups as GroupsIcon,
  DirectionsCar as DirectionsCarIcon,
  LocalShipping as LocalShippingIcon,
  SupervisorAccount as SupervisorAccountIcon,
  Apartment as DepartmentIcon,
  Work as PosteIcon,
  Category as CategoryIcon,
  Business as ServiceIcon,
  LocationCity as SiteIcon,
  Assignment as ActiviteIcon,
} from "@mui/icons-material";
import { PosteService } from "../../../Services/Collaborateur/PosteService";
import { CategorieService } from "../../../Services/Collaborateur/CategorieService";
import { ServiceCollabService } from "../../../Services/Collaborateur/ServiceCollabService";
import { SiteService } from "../../../Services/Collaborateur/SiteService";
import { ActiviteService } from "../../../Services/Collaborateur/ActiviteService";
import { DepartementService } from "../../../Services/Collaborateur/DepartementService";

const StatCard = ({ title, value, color, Icon }) => {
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
        borderTop: `4px solid ${color}`,
        height: 140,
        width: "270px",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 3,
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
          <Typography variant="subtitle1" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            backgroundColor: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: color,
            ml: 1,
          }}
        >
          <Icon fontSize="medium" />
        </Box>
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: -20,
          right: -20,
          opacity: 0.5,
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
  const [stats, setStats] = useState({
    postes: 0,
    categories: 0,
    services: 0,
    sites: 0,
    activites: 0,
    departements: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [postes, categories, services, sites, activites, departements] =
          await Promise.all([
            PosteService.getcount(),
            CategorieService.getcount(),
            ServiceCollabService.getcount(),
            SiteService.getcount(),
            ActiviteService.getcount(),
            DepartementService.getcount(),
          ]);

        setStats({
          postes: postes,
          categories: categories,
          services: services,
          sites: sites,
          activites: activites,
          departements: departements,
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
      title: "Postes",
      value: loading ? "--" : stats.postes,
      color: theme.palette.primary.main,
      Icon: PosteIcon,
    },
    {
      title: "Catégories",
      value: loading ? "--" : stats.categories,
      color: theme.palette.secondary.main,
      Icon: CategoryIcon,
    },
    {
      title: "Services",
      value: loading ? "--" : stats.services,
      color: theme.palette.success.main,
      Icon: ServiceIcon,
    },
    {
      title: "Sites",
      value: loading ? "--" : stats.sites,
      color: theme.palette.warning.main,
      Icon: SiteIcon,
    },
    {
      title: "Activités",
      value: loading ? "--" : stats.activites,
      color: theme.palette.error.main,
      Icon: ActiviteIcon,
    },
    {
      title: "Départements",
      value: loading ? "--" : stats.departements,
      color: theme.palette.info.main,
      Icon: DepartmentIcon,
    },
  ];

  // Diviser les éléments en deux groupes de 3
  const firstRowItems = statItems.slice(0, 3);
  const secondRowItems = statItems.slice(3, 6);

  return (
    <Box
      sx={{
        width: "100%",
        p: 2,
        boxSizing: "border-box",
      }}
    >
      {/* Première ligne avec 3 cartes */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        {firstRowItems.map((stat, index) => (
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

      {/* Deuxième ligne avec 3 cartes */}
      <Grid container spacing={2}>
        {secondRowItems.map((stat, index) => (
          <Grid item xs={12} sm={6} md={4} key={`second-${index}`}>
            <StatCard
              title={stat.title}
              value={stat.value}
              color={stat.color}
              Icon={stat.Icon}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
