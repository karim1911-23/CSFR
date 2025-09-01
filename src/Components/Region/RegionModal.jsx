import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Divider,
  Button,
  TextField,
  Stack,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import UploadRegion from "./UploadRegion";
import TableRegion from "./TableRegion";
import axios from "axios";
import { useRegion } from "../../Contexts/RegionContexte";

export default function RegionModal() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRegion, setNewRegion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { setOpenAddRegion } = useRegion();
  const [success, setSuccess] = useState(false);

  const handleAddRegion = async () => {
    if (!newRegion.trim()) {
      setError("Le nom de la région ne peut pas être vide");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await axios.post(
        process.env.REACT_APP_API_URL + "api/admin/region/create",
        { nom: newRegion },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 201) {
        setSuccess(true);
        setNewRegion("");
        setTimeout(() => {
          setShowAddForm(false);
          setSuccess(false);
          window.location.reload();
        }, 1500);
      }
    } catch (err) {
      console.error("Erreur lors de l'ajout:", err);
      setError(
        err.response?.data?.message || "Erreur lors de l'ajout de la région"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 2,
        boxShadow: 3,
        position: "relative",
        width: "100%",
        maxWidth: "900px",
        mx: "auto",
        my: 3,
        height: "90vh",
        overflow: "auto",
      }}
    >
      {/* Header avec bouton de fermeture */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight="bold" color="primary">
          Gestion des Régions
        </Typography>
        <IconButton
          onClick={() => setOpenAddRegion(false)}
          size="small"
          sx={{
            color: "text.secondary",
            "&:hover": {
              backgroundColor: "action.hover",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          {/* Partie gauche - Bouton Ajouter */}
          <Box>
            {!showAddForm ? (
              <Button
                variant="contained"
                color="secondary"
                startIcon={<AddIcon />}
                onClick={() => setShowAddForm(true)}
                sx={{
                  textTransform: "none",
                  px: 3,
                  py: 1,
                  borderRadius: 1,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                    backgroundColor: "secondary.dark",
                  },
                }}
              >
                Ajouter une région
              </Button>
            ) : (
              <Stack direction="row" spacing={2} alignItems="center">
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder="Nom de la région"
                  value={newRegion}
                  onChange={(e) => setNewRegion(e.target.value)}
                  sx={{ width: 250 }}
                  autoFocus
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddRegion}
                  disabled={isSubmitting}
                  sx={{
                    textTransform: "none",
                    px: 3,
                    py: 1,
                    borderRadius: 1,
                    boxShadow: "none",
                    "&:hover": {
                      boxShadow: "none",
                      backgroundColor: "primary.dark",
                    },
                  }}
                >
                  {isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Confirmer"
                  )}
                </Button>
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewRegion("");
                    setError(null);
                  }}
                  sx={{
                    textTransform: "none",
                    px: 3,
                    py: 1,
                    borderRadius: 1,
                  }}
                >
                  Annuler
                </Button>
              </Stack>
            )}
          </Box>

          {/* Partie droite - Upload */}
          <Box>
            <UploadRegion />
          </Box>
        </Box>

        {error && (
          <Box mt={2}>
            <Typography color="error">{error}</Typography>
          </Box>
        )}

        {success && (
          <Box mt={2}>
            <Typography color="success.main">
              Région ajoutée avec succès!
            </Typography>
          </Box>
        )}
      </Box>

      <Box sx={{ mt: 2 }}>
        <Typography
          variant="subtitle1"
          gutterBottom
          sx={{ fontWeight: 500, mb: 2 }}
        >
          Liste des régions
        </Typography>
        <TableRegion />
      </Box>
    </Paper>
  );
}
