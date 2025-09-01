import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Box,
  Skeleton,
  useTheme,
  Chip,
  Avatar,
  Tooltip,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { VehiculeService } from "../../Services/VehiculeService";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { useNavigate } from "react-router-dom";

export default function VehiculeRecent() {
  const theme = useTheme();
  const [vehicules, setVehicules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { setVehiculeId, setShowVehicule } = useVehiculePage();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchLastVehicules = async () => {
      try {
        const response = await VehiculeService.getlast3();
        setVehicules(response);
      } catch (err) {
        setError(err.message);
        console.error("Erreur lors de la récupération des véhicules:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLastVehicules();
  }, []);

  if (error) {
    return (
      <Box
        sx={{
          p: 2,
          backgroundColor: theme.palette.error.light,
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography color="error" variant="body2">
          Erreur lors du chargement des données: {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        overflow: "hidden",
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        boxShadow: theme.shadows[1],
      }}
    >
      <Box
        sx={{
          p: 2,
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <DirectionsCarIcon fontSize="small" />
          Derniers véhicules enregistrés
        </Typography>
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          maxHeight: 440,
          borderRadius: 0,
          boxShadow: "none",
        }}
      >
        <Table stickyHeader aria-label="table des derniers véhicules">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                ID
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                Matricule
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <EventIcon fontSize="small" />
                  Enregistré le
                </Box>
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? [1, 2, 3].map((item) => (
                  <TableRow key={item}>
                    <TableCell>
                      <Skeleton variant="text" width={40} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={100} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={120} />
                    </TableCell>
                    <TableCell align="center">
                      <Skeleton variant="circular" width={40} height={40} />
                    </TableCell>
                  </TableRow>
                ))
              : vehicules.map((vehicule) => (
                  <TableRow
                    key={vehicule.id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    <TableCell>
                      <Chip
                        label={`#${vehicule.id}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body1" fontWeight={500}>
                        {vehicule.matricule}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {vehicule.createdAt}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Voir détails" arrow>
                        <IconButton
                          color="primary"
                          aria-label="Voir détails"
                          onClick={() => {
                            navigate("/cs/vehicule");
                            setVehiculeId(vehicule.id);
                            setShowVehicule(true);
                          }}
                          sx={{
                            "&:hover": {
                              backgroundColor: theme.palette.primary.light,
                            },
                          }}
                        >
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>

      {!loading && vehicules.length === 0 && (
        <Box
          sx={{
            p: 3,
            textAlign: "center",
            color: theme.palette.text.secondary,
          }}
        >
          <Typography variant="body2">Aucun véhicule récent trouvé</Typography>
        </Box>
      )}
    </Box>
  );
}
