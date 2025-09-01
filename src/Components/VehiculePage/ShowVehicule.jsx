import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Divider,
  Chip,
  CircularProgress,
  Paper,
  Box,
} from "@mui/material";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { VehiculeService } from "../../Services/VehiculeService";

export function ShowVehicule() {
  const { showVehicule, setShowVehicule, vehiculeId } = useVehiculePage();
  const [vehicule, setVehicule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!vehiculeId) return;

      setLoading(true);
      setError(null);
      try {
        const data = await VehiculeService.getById(vehiculeId);
        setVehicule(data);
      } catch (err) {
        console.error("Failed to fetch vehicle:", err);
        setError("Erreur lors du chargement des données du véhicule");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [vehiculeId]);

  const handleClose = () => {
    setShowVehicule(false);
    setError(null);
  };

  const InfoRow = ({ label, value }) => (
    <Box mb={2}>
      <Typography variant="subtitle2" color="textSecondary">
        {label}
      </Typography>
      <Typography variant="body1">
        {value || <span style={{ color: "#999" }}>Non spécifié</span>}
      </Typography>
    </Box>
  );

  const SectionTitle = ({ children }) => (
    <Typography
      variant="h6"
      gutterBottom
      sx={{
        mb: 2,
        pb: 1,
        borderBottom: "1px solid #eee",
        fontWeight: "bold",
      }}
    >
      {children}
    </Typography>
  );

  const VehicleStatusChip = ({ status }) => {
    const statusColors = {
      EN_MARCHE: "success",
      EN_ARRET_DISPONIBLE: "warning",
      EN_ARRET_CHEZ_DISTRIBUTEUR: "warning",
      EN_RENNOVATION: "info",
      NEUF: "primary",
      OCCASION: "secondary",
    };

    const statusLabels = {
      EN_MARCHE: "En marche",
      EN_ARRET_DISPONIBLE: "Arrêt disponible",
      EN_ARRET_CHEZ_DISTRIBUTEUR: "Chez distributeur",
      EN_RENNOVATION: "En rénovation",
      NEUF: "Neuf",
      OCCASION: "Occasion",
    };

    return (
      <Chip
        label={statusLabels[status] || status}
        color={statusColors[status] || "default"}
        size="small"
      />
    );
  };

  if (!showVehicule) return null;

  return (
    <Dialog
      open={showVehicule}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { borderRadius: 2 } }}
    >
      <DialogTitle sx={{ bgcolor: "primary.main", color: "white" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Détails du Véhicule</Typography>
          {vehicule?.matricule && (
            <Chip
              label={vehicule.matricule}
              sx={{ color: "white", bgcolor: "primary.dark" }}
            />
          )}
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ py: 3 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Paper elevation={0} sx={{ p: 2, bgcolor: "error.light" }}>
            <Typography color="error">{error}</Typography>
          </Paper>
        ) : vehicule ? (
          <Grid container spacing={3}>
            {/* Colonne 1 - Informations générales */}
            <Grid item xs={12} md={6}>
              <SectionTitle>Informations Générales</SectionTitle>

              <InfoRow label="Mat AX" value={vehicule.matAX} />
              <InfoRow label="WW" value={vehicule.ww} />
              <InfoRow label="Numéro Châssis" value={vehicule.numeroChasse} />
              <InfoRow
                label="Date Mise Circulation"
                value={
                  vehicule.dmc
                    ? new Date(vehicule.dmc).toLocaleDateString()
                    : null
                }
              />

              <Box mt={2}>
                <InfoRow
                  label="Statut"
                  value={
                    <VehicleStatusChip status={vehicule.actionVehicules} />
                  }
                />
              </Box>
              {vehicule.remorque && (
                <Box mt={2}>
                  <InfoRow
                    label="Remoruqe"
                    value={
                      <VehicleStatusChip status={vehicule.remorque.matricule} />
                    }
                  />
                </Box>
              )}

              <InfoRow
                label="Type Véhicule"
                value={
                  <Chip
                    label={vehicule.typeVehicule}
                    color="secondary"
                    size="small"
                  />
                }
              />

              {/*  {vehicule.habillage && (
                <InfoRow
                  label="Client"
                  value={vehicule.client?.nom || "Non spécifié"}
                />
              )} */}
            </Grid>

            {/* Colonne 2 - Caractéristiques techniques */}
            <Grid item xs={12} md={6}>
              <SectionTitle>Caractéristiques Techniques</SectionTitle>

              <InfoRow label="Énergie" value={vehicule.energie?.energie} />
              <InfoRow label="Marque" value={vehicule.marque?.marque} />
              <InfoRow label="Modèle" value={vehicule.modele?.modele} />
              <InfoRow label="Tonnage" value={vehicule.tonnage?.tonnage} />
              <InfoRow
                label="Propriété CG"
                value={vehicule.proprieteCarteGrise?.proprieteCarteGrise}
              />
              <InfoRow label="Type" value={vehicule.type?.type} />

              {vehicule.typeVehicule === "TRUCK" && (
                <InfoRow
                  label="Remorque"
                  value={vehicule.remorque?.matricule || "Aucune"}
                />
              )}
            </Grid>
          </Grid>
        ) : null}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          color="primary"
          sx={{ borderRadius: 1 }}
        >
          Fermer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
