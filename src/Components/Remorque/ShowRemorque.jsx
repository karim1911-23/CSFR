import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  CircularProgress,
  Chip,
  Box,
  Paper,
} from "@mui/material";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import { RemorqueService } from "../../Services/RemorqueService";

export default function ShowRemorque() {
  const { showRemorqueId, setShowRemorque } = useRemorque();
  const [remorque, setRemorque] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRemorque = async () => {
      if (!showRemorqueId) return;

      setLoading(true);
      setError(null);
      try {
        const data = await RemorqueService.getById(showRemorqueId);
        setRemorque(data);
      } catch (err) {
        console.error("Erreur de chargement :", err);
        setError("Impossible de charger les données de la remorque.");
      } finally {
        setLoading(false);
      }
    };

    fetchRemorque();
  }, [showRemorqueId]);

  const handleClose = () => {
    setShowRemorque(false);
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

  return (
    <Dialog
      open={!!showRemorqueId}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 2 } }}
    >
      <DialogTitle sx={{ bgcolor: "primary.main", color: "white" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Détails de la Remorque</Typography>
          {remorque?.matricule && (
            <Chip
              label={remorque.matricule}
              sx={{ bgcolor: "primary.dark", color: "white" }}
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
        ) : remorque ? (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <SectionTitle>Informations Générales</SectionTitle>
              <InfoRow label="Matricule" value={remorque.matricule} />
            </Grid>

            <Grid item xs={12} md={6}>
              <SectionTitle>Caractéristiques</SectionTitle>
              <InfoRow label="Marque" value={remorque.marque} />
              <InfoRow label="Genre" value={remorque.genre} />
              <InfoRow label="Tonnage" value={remorque.tonnage} />
              <InfoRow label="Propriété" value={remorque.propriete} />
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
