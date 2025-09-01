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
  Tooltip,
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
  Business,
  Phone,
  Download,
} from "@mui/icons-material";
import { useNotification } from "../../Contexts/NotificationContexte";
import { HabillageService } from "../../Services/HabillageService";
import axios from "axios";

const ShowNotification = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const { notificationId, setShow } = useNotification();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching data for superviseurId:", notificationId);

        const res = await HabillageService.getById(notificationId);
        setData(res);
        console.log("Données chargées :", res);
        setLoading(false);
      } catch (err) {
        setError("Erreur lors du chargement des données");
        setLoading(false);
      }
    };

    if (notificationId) {
      fetchData();
    }
  }, [notificationId]);

  const formatDate = (dateString) => {
    if (!dateString || dateString.includes("Invalid")) return "Non spécifié";
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  const handleDownload = async (imageUrl, imageLabel) => {
    // Cette fonction sera implémentée selon votre API
    console.log("Téléchargement de l'image:", imageUrl, imageLabel);
    const filename = imageUrl.split("/").pop();
    try {
      const response = await axios.get(
        process.env.REACT_APP_API_URL +
          `api/adminuser/files/download/${filename}`,
        {
          responseType: "blob", // important pour les fichiers binaires
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`, // ajout du token
          },
        }
      );

      // Crée un lien temporaire pour déclencher le téléchargement
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Erreur lors du téléchargement :", error);
    }
  };

  const handleImageClick = (img) => {
    setSelectedImage(img);
  };

  const handleCloseImageDialog = () => {
    setSelectedImage(null);
  };

  // Images disponibles
  const images = [
    { id: 1, url: data?.img1, label: "Image 1" },
    { id: 2, url: data?.img2, label: "Image 2" },
    { id: 3, url: data?.img3, label: "Image 3" },
    { id: 4, url: data?.img4, label: "Image 4" },
  ].filter((img) => img.url);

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

  if (!data) {
    return (
      <Box mt={2}>
        <Alert severity="info">Aucune donnée disponible</Alert>
      </Box>
    );
  }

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
      onClick={() => setShow(false)}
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
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bouton fermer */}
        <IconButton
          onClick={() => setShow(false)}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            zIndex: 1,
            bgcolor: "background.paper",
          }}
        >
          <CancelIcon />
        </IconButton>

        {/* Section Images */}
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
              gridTemplateColumns: "repeat(2, 1fr)", // 2 colonnes
              gap: 2,
              mb: 2,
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
                    border: "1px solid #e5e7eb",
                    height: "100%",
                    minHeight: "150px",
                    cursor: "pointer",
                    "&:hover": { boxShadow: 3 },
                  }}
                  onClick={() => handleImageClick(img)}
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

                  {/* Bandeau en bas */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      bgcolor: "rgba(0,0,0,0.7)",
                      color: "white",
                      p: 0.5,
                    }}
                  >
                    <Typography variant="caption">{img.label}</Typography>
                    <Tooltip title="Télécharger">
                      <IconButton
                        size="small"
                        color="inherit"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(img.url, img.label);
                        }}
                      >
                        <Download fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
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
                  bgcolor: "#f8fafc",
                }}
              >
                <Typography>Aucune image disponible</Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Section Infos */}
        <Box sx={{ width: { xs: "100%", md: "50%" }, p: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Détails de l'habillage
          </Typography>

          {/* Informations */}
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.light" }}>
                  <ConfirmationNumber sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Matricule"
                secondary={data.matricule || "Non spécifié"}
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "secondary.light" }}>
                  <LocationOn sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Région"
                secondary={data.region || "Non spécifiée"}
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "info.light" }}>
                  <DateRange sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Date de création"
                secondary={formatDate(data.dateCreation)}
              />
            </ListItem>

            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light" }}>
                  <CalendarMonth sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Mois"
                secondary={data.mois || "Non spécifié"}
              />
            </ListItem>
          </List>

          <Divider sx={{ my: 2 }} />

          {/* Info Client */}
          <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
            <Business sx={{ mr: 1, verticalAlign: "middle" }} /> Informations
            Client
          </Typography>
          <Box sx={{ pl: 4, mb: 2 }}>
            <Typography>
              <strong>Nom:</strong> {data.superviseur?.client?.nom || "N/A"}
            </Typography>
            <Typography sx={{ mt: 1 }}>
              <Phone fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
              {data.superviseur?.client?.telephone || "Non renseigné"}
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Info Superviseur */}
          <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
            <Person sx={{ mr: 1, verticalAlign: "middle" }} /> Informations
            Superviseur
          </Typography>
          <Box sx={{ pl: 4, mb: 2 }}>
            <Typography>
              <strong>Nom:</strong> {data.superviseur?.nom}{" "}
              {data.superviseur?.prenom}
            </Typography>
            <Typography>
              Telephone: {data.superviseur?.telephone || "Non renseigné"}
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Remarque */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 500 }}>
              <Notes sx={{ mr: 1, color: "primary.main" }} /> Remarques
            </Typography>
            <Paper variant="outlined" sx={{mb:3, p: 2, minHeight: 80 }}>
              <Typography>
                {data.remarque && data.remarque.trim() !== "" ? (
                  data.remarque
                ) : (
                  <span style={{ color: "#888" }}>Aucune remarque</span>
                )}
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Paper>

      {/* Dialog pour afficher l'image sélectionnée */}
      {selectedImage && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1400,
            p: 2,
          }}
          onClick={handleCloseImageDialog}
        >
          <Box
            sx={{
              position: "relative",
              maxWidth: "90%",
              maxHeight: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <IconButton
              onClick={handleCloseImageDialog}
              sx={{
                position: "absolute",
                right: 8,
                top: 8,
                zIndex: 1,
                bgcolor: "background.paper",
              }}
            >
              <CancelIcon />
            </IconButton>
            <img
              src={selectedImage.url}
              alt={selectedImage.label}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                display: "block",
                margin: "0 auto",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 16,
                left: 16,
                right: 16,
                bgcolor: "rgba(0,0,0,0.6)",
                color: "white",
                p: 1,
                borderRadius: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography>{selectedImage.label}</Typography>
              <Tooltip title="Télécharger">
                <IconButton
                  color="inherit"
                  onClick={() =>
                    handleDownload(selectedImage.url, selectedImage.label)
                  }
                >
                  <Download />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ShowNotification;
