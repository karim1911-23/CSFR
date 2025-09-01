import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
} from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  DateRange,
  LocationOn,
  Image as ImageIcon,
  Notes,
  ConfirmationNumber,
  CalendarMonth,
  Person,
  Close,
} from "@mui/icons-material";
import axios from "axios";
import { useHabillage } from "../../Contexts/HabillageContexte";

const ShowHabillage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { habillage, setHabillage, habillgeid, setHabillageId } =
    useHabillage();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({
          url: `http://localhost:8080/api/adminuser/habillage/${habillgeid}`,
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });
        console.log("Response data:", response.data);
        
        setData(response.data);
      } catch (err) {
        setError(err.message || "Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    if (habillgeid) {
      fetchData();
    }
  }, [habillgeid]);

  const formatDate = (dateString) => {
    if (!dateString || dateString.includes("Invalid")) return "Non spécifié";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR");
  };

  const handleClose = () => {
    setHabillage(false);
    setHabillageId(null);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box mt={2}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!data || !habillage) {
    return (
      <Box mt={2}>
        <Alert severity="info">Aucune donnée disponible</Alert>
      </Box>
    );
  }

  // Extraire les images dans un tableau
  const images = [
    { id: 1, url: data.img1, label: "Image 1" },
    { id: 2, url: data.img2, label: "Image 2" },
    { id: 3, url: data.img3, label: "Image 3" },
    { id: 4, url: data.img4, label: "Image 4" },
  ].filter((img) => img.url);

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1300,
        p: 2,
      }}
      onClick={handleClose}
    >
      <Paper
        elevation={3}
        sx={{
          width: "90%",
          maxWidth: 1000,
          maxHeight: "90vh",
          overflow: "auto",
          borderRadius: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bouton de fermeture */}
        <CancelIcon
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: "11%",
            fontSize: 36,
            top: "8%",
            cursor: "pointer",
            zIndex: 1,
          }}
        />

        {/* Section Images - Gauche */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            p: 3,
            borderRight: { md: "1px solid #e0e0e0" },
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ display: "flex", alignItems: "center" }}
          >
            <ImageIcon sx={{ mr: 1, color: "primary.main" }} />
            <span style={{ fontWeight: 600 }}>Galerie d'images</span>
            <Chip
              label={`${images.length}/4`}
              size="small"
              sx={{ ml: 1 }}
              color={images.length === 4 ? "success" : "default"}
            />
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)", // 2 colonnes fixes
              gap: 2,
              mt: 2,
              minHeight: "300px",
            }}
          >
            {images.length > 0 ? (
              images.map((img) => (
                <Box
                  key={img.id}
                  sx={{
                    position: "relative",
                    borderRadius: "8px",
                    overflow: "hidden",
                    border: "1px solid #e0e0e0",
                    height: "100%",
                    minHeight: "150px",
                    "&:hover": {
                      boxShadow: 3,
                    },
                  }}
                >
                  <img
                    src={img.url}
                    alt={img.label}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      bgcolor: "rgba(0,0,0,0.7)",
                      color: "white",
                      p: 0.5,
                      textAlign: "center",
                    }}
                  >
                    {img.label}
                  </Typography>
                </Box>
              ))
            ) : (
              <Box
                sx={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  color: "text.secondary",
                  border: "2px dashed #e5e7eb",
                  borderRadius: "8px",
                  bgcolor: "background.default",
                }}
              >
                <Typography>Aucune image disponible</Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Section Infos - Droite */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            p: 3,
            overflow: "auto",
          }}
        >
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Détails de l'habillage
          </Typography>

          <List sx={{ "& .MuiListItem-root": { px: 0 } }}>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.light" }}>
                  <ConfirmationNumber sx={{ color: "primary.contrastText" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Matricule"
                secondary={
                  <Typography sx={{ fontWeight: 500 }}>
                    {data.matricule || "Non spécifié"}
                  </Typography>
                }
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "secondary.light" }}>
                  <LocationOn sx={{ color: "secondary.contrastText" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Région"
                secondary={
                  <Typography sx={{ fontWeight: 500 }}>
                    {data.region || "Non spécifiée"}
                  </Typography>
                }
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "info.light" }}>
                  <DateRange sx={{ color: "info.contrastText" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Date de création"
                secondary={
                  <Typography sx={{ fontWeight: 500 }}>
                    {formatDate(data.dateCreation)}
                  </Typography>
                }
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light" }}>
                  <CalendarMonth sx={{ color: "warning.contrastText" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Mois"
                secondary={
                  <Typography sx={{ fontWeight: 500 }}>
                    {data.mois && !data.mois.includes("Invalid")
                      ? data.mois
                      : "Non spécifié"}
                  </Typography>
                }
              />
            </ListItem>

            {/*    {data.superviseur && (
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "success.light" }}>
                    <Person sx={{ color: "success.contrastText" }} />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary="Superviseur"
                  secondary={
                    <Typography sx={{ fontWeight: 500 }}>
                      {data.superviseur}
                    </Typography>
                  }
                />
              </ListItem>
            )} */}
          </List>

          <Divider sx={{ my: 2 }} />

          <Box>
            <Typography
              variant="subtitle1"
              sx={{ display: "flex", alignItems: "center", mb: 1 }}
            >
              <Notes sx={{ mr: 1, color: "primary.main" }} />
              <span style={{ fontWeight: 500 }}>Remarques</span>
            </Typography>
            <Paper
              variant="outlined"
              sx={{ p: 2, bgcolor: "background.default", minHeight: 80 }}
            >
              <Typography>
                {data.remarque || (
                  <Typography color="text.secondary" fontStyle="italic">
                    Aucune remarque fournie
                  </Typography>
                )}
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default ShowHabillage;
