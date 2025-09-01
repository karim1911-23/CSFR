import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  OutlinedInput,
  IconButton,
  Button,
  Paper,
  Chip,
  Avatar,
} from "@mui/material";
import {
  Close,
  AddPhotoAlternate,
  Delete,
  CheckCircle,
  CloudUpload,
} from "@mui/icons-material";
import axios from "axios";
import { date } from "zod";
import { SuperviseurService } from "../../Services/SuperviseurService";
import { HabillageService } from "../../Services/HabillageService";
import { useHabillage } from "../../Contexts/HabillageContexte";
import { useToast } from "../../Contexts/ToastContext";

const ModalAdd = ({ onClose }) => {
  const [selectedRegion, setSelectedRegion] = useState("");
  const [images, setImages] = useState([]);
  const [regions, setR] = useState([]);
  const [matricules, setM] = useState([]);
  const [client, setClient] = useState();
  const [matricule, setMatricule] = useState("");
  const [remarque, setRemarque] = useState("");
  const { clicked, setClicked } = useHabillage();
  const { showHideToast } = useToast();

  useEffect(() => {
    async function get() {
      try {
        const res = await SuperviseurService.getById(
          sessionStorage.getItem("userId")
        );
        setClient(res); // res = l'utilisateur

        // maintenant, on mappe directement regions et vehicules
        setR(res.regions.map((r) => r.nom));
        setM(res.vehicules.map((v) => v.matAX));
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    }
    get();
  }, []);

  // Données exemple

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9),
    }));

    if (images.length + files.length > 4) {
      showHideToast("Vous ne pouvez pas télécharger plus de 4 images !","error");
      return;
    }

    setImages((prev) => [...prev, ...files]);
  };

  const removeImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      const now = new Date();

      // Format dd/MM/yyyy
      const jour = String(now.getDate()).padStart(2, "0");
      const mois = String(now.getMonth() + 1).padStart(2, "0");
      const annee = now.getFullYear();
      const dateSimple = `${jour}/${mois}/${annee}`;

      // Extraction du nom du mois (avec majuscule)
      const moisNom = now.toLocaleString("fr-FR", { month: "long" });
      const moisFinal = moisNom.charAt(0).toUpperCase() + moisNom.slice(1);
      // Extraire les extensions des images
      const extensions = images.map((img) => {
        const nameParts = img.file.name.split(".");
        return nameParts.length > 1 ? "." + nameParts.pop() : "";
      });

      // Ajouter les fichiers dans le formData
      images.forEach((img) => {
        formData.append("file", img.file);
      });

      formData.append("matricule", matricule);

      formData.append("mois", moisFinal);
      // Construire l'objet data avec extensions ajoutées
      const data = {
        matricule,
        region: selectedRegion,
        remarque,
        img1: matricule + "_" + moisFinal + "_1" + (extensions[0] || ""),
        img2: matricule + "_" + moisFinal + "_2" + (extensions[1] || ""),
        img3: matricule + "_" + moisFinal + "_3" + (extensions[2] || ""),
        img4: matricule + "_" + moisFinal + "_4" + (extensions[3] || ""),
        mois: moisFinal,
        dateCreation: dateSimple,
        superviseur: {
          id: sessionStorage.getItem("userId"),
        },
      };

      console.log("Données à soumettre :", data);

      await HabillageService.create(data);

      console.log("Données soumises avec succès");

      await axios({
        method: "POST",
        url:
          process.env.REACT_APP_API_URL + "api/adminuser/files/uploadMultiple",
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      });

      console.log("Images uploadées avec succès");
      setClicked(clicked + 1); // Incrémente le compteur de clics
      onClose(); // Ferme la modal après soumission
      showHideToast("Ajout effectué avec succès");
    } catch (error) {
      console.error("Erreur lors de la soumission:", error);
      showHideToast("Erreur lors de l'ajout", "error");
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: { xs: "95vw", md: "80vw" },
        maxWidth: "1200px",
        maxHeight: "90vh",
        bgcolor: "background.paper",
        borderRadius: "16px",
        overflow: "hidden",
        zIndex: 1300,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          p: 2,
          zIndex: 1,
        }}
      >
        <IconButton color="inherit">
          <Close onClick={onClose} />
        </IconButton>
      </Box>

      {/* Image Preview Section */}
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          p: 3,
          bgcolor: "#f9fafb",
          borderRight: { md: "1px solid #e5e7eb" },
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          Prévisualisation
        </Typography>

        <Box
          sx={{
            flexGrow: 1,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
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
                }}
              >
                <img
                  src={img.preview}
                  alt="Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <IconButton
                  onClick={() => removeImage(img.id)}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    bgcolor: "rgba(0,0,0,0.5)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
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
              <AddPhotoAlternate
                sx={{ fontSize: 48, mb: 1, color: "#9ca3af" }}
              />
              <Typography>Aucune image sélectionnée</Typography>
            </Box>
          )}
        </Box>

        <Button
          component="label"
          variant="outlined"
          color="primary"
          startIcon={<CloudUpload />}
          disabled={images.length >= 4}
          sx={{
            width: "100%",
            py: 1.5,
            borderStyle: "dashed",
            bgcolor: images.length >= 4 ? "#f3f4f6" : "transparent",
          }}
        >
          <input
            type="file"
            hidden
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            disabled={images.length >= 4}
          />
          {images.length >= 4 ? "Maximum 4 images" : "Ajouter des images"}
        </Button>
        {images.length > 0 && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
            {images.length}/4 images sélectionnées
          </Typography>
        )}
      </Box>

      {/* Form Section */}
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 3,
          overflowY: "auto",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
          Ajouter un nouvel élément
        </Typography>

        {/* Matricule Field */}
        <FormControl fullWidth>
          <InputLabel id="matricule-label">Matricule</InputLabel>
          <Select
            labelId="matricule-label"
            value={matricule}
            onChange={(e) => setMatricule(e.target.value)}
            label="Matricule"
            sx={{
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
                gap: 1,
              },
            }}
          >
            {matricules.map((mat) => (
              <MenuItem key={mat} value={mat}>
                {mat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Régions Field - Version Sélection Unique */}
        <FormControl fullWidth>
          <InputLabel id="region-label">Région</InputLabel>
          <Select
            labelId="region-label"
            value={selectedRegion} // Utilisez un state unique au lieu d'un tableau
            onChange={(e) => setSelectedRegion(e.target.value)} // Mettez à jour directement la valeur
            label="Région"
          >
            {regions.map((region) => (
              <MenuItem key={region} value={region}>
                {region}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Remarque Field */}
        <TextField
          label="Remarque"
          multiline
          rows={4}
          fullWidth
          value={remarque}
          onChange={(e) => setRemarque(e.target.value)}
          variant="outlined"
          sx={{
            "& .MuiOutlinedInput-root": {
              alignItems: "flex-start",
            },
          }}
        />

        {/* Submit Button */}
        <Button
          variant="contained"
          color="primary"
          size="large"
          startIcon={<CheckCircle />}
          onClick={handleSubmit}
          sx={{
            mt: 2,
            py: 1.5,
            borderRadius: "8px",
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          Confirmer l'ajout
        </Button>
      </Box>
    </Paper>
  );
};

export default ModalAdd;
