import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Avatar,
  Chip,
  Stack,
  Divider,
  CircularProgress,
  Pagination,
} from "@mui/material";
import {
  Person,
  Business,
  DateRange,
  ConfirmationNumber,
} from "@mui/icons-material";
import { HabillageService } from "../../Services/HabillageService";
import { useNotification } from "../../Contexts/NotificationContexte";

const NotificationPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { show, setShow, setNotificationId, dataS, mois, matricule, superv } =
    useNotification();
  //
  // Pagination
  const [page, setPage] = useState(1);
  const notificationsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log("Fetching notifications with filters:", {
          mois,
          matricule,
          superv,
        });

        // ✅ Si filtres présents, appel du search sinon getAll
        if (mois || matricule || superv) {
          const response = await HabillageService.search({
            mois,
            matricule: matricule,
            superviseur: superv,
          });
          setData(response);
        } else {
          const response = await HabillageService.getAll();
          setData(response);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [mois, matricule, superv]);

  /* useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await HabillageService.getAll();
        setData(response);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [dataS]); */

  // Format date simple avec JS natif
  const formatDate = (dateString) => {
    if (!dateString) return "Date inconnue";
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Découper les notifications pour la pagination
  const startIndex = (page - 1) * notificationsPerPage;
  const paginatedData = data.slice(
    startIndex,
    startIndex + notificationsPerPage
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  if (data.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: "center", mt: 3 }}>
        <Typography variant="body1" color="text.secondary">
          Aucune notification disponible
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      {paginatedData.map((item) => (
        <Paper
          key={item.id}
          elevation={3}
          sx={{
            width: "100%",
            p: 3,
            mb: 3,
            borderRadius: 2,
            borderLeft: "4px solid #2d4e4f",
            "&:hover": {
              boxShadow: 6,
              transform: "translateY(-2px)",
              transition: "all 0.3s ease",
            },
          }}
        >
          {/* En-tête avec date */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Chip
              icon={<DateRange fontSize="small" />}
              label={formatDate(item.dateCreation)}
              variant="outlined"
              size="small"
            />
            <Chip
              icon={<ConfirmationNumber fontSize="small" />}
              label={`Matricule: ${item.matricule || "N/A"}`}
              color="primary"
              size="small"
            />
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Corps de la notification */}
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            {/* Section gauche - Infos */}
            <Box display="flex" alignItems="center" gap={3}>
              <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
                <Person fontSize="large" />
              </Avatar>

              <Box>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
                  {item.superviseur?.nom || "Superviseur inconnu"}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={1}>
                  <Business color="action" fontSize="small" />
                  <Typography variant="body2" color="text.secondary">
                    {item.superviseur?.client?.nom || "Client non spécifié"}
                  </Typography>
                </Stack>
              </Box>
            </Box>

            {/* Bouton droit */}
            <Button
              variant="contained"
              onClick={() => {
                setNotificationId(item.id);
                setShow(true);
              }}
              sx={{
                bgcolor: "#2d4e4f",
                color: "white",
                px: 3,
                py: 1.5,
                borderRadius: 1,
                textTransform: "none",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "#1d3e3f",
                },
              }}
            >
              Consulter détails
            </Button>
          </Box>
        </Paper>
      ))}

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={2}>
        <Pagination
          count={Math.ceil(data.length / notificationsPerPage)}
          page={page}
          onChange={(event, value) => setPage(value)}
          color="primary"
        />
      </Box>
    </Box>
  );
};

export default NotificationPage;
