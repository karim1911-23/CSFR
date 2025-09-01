import React, { useEffect, useState } from "react";
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Grid,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import { EnergieService } from "../../Services/Vehicule/EnergieService";
import { LieuArretService } from "../../Services/Vehicule/LieuArretService";
import { MarqueService } from "../../Services/Vehicule/MarqueService";
import { ModeleService } from "../../Services/Vehicule/ModeleService";
import { ProprieteCarteGriseService } from "../../Services/Vehicule/ProprieteCarteGriseService";
import { TypeService } from "../../Services/Vehicule/TypeService";
import { RemorqueService } from "../../Services/RemorqueService";
import { ClientService } from "../../Services/ClientService";
import { VehiculeService } from "../../Services/VehiculeService";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { useToast } from "../../Contexts/ToastContext";
import { TonnageService } from "../../Services/Vehicule/TonnageService";

export default function NewVehicule() {
  const { setOpenAddVehicule, clickedvehicule, setclickedVehicule } =
    useVehiculePage();
  const { showHideToast } = useToast();

  const [formData, setFormData] = useState({
    matAX: "",
    matricule: "",
    ww: "",
    numeroChasse: "",
    dmc: "",
    typeVehicule: "",
    energie: null,
    marque: null,
    tonnage: null,
    modele: null,
    proprieteCarteGrise: null,
    type: null,
    remorque: null,
  });

  const [energies, setEnergies] = useState([]);
  const [lieux, setLieux] = useState([]);
  const [marques, setMarques] = useState([]);
  const [modeles, setModeles] = useState([]);
  const [proprietes, setProprietes] = useState([]);
  const [types, setTypes] = useState([]);
  const [remorques, setRemorques] = useState([]);
  const [tonnages, setTonnages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({}); // État pour stocker les erreurs

  useEffect(() => {
    async function fetchData() {
      try {
        const [
          energiesData,
          lieuxData,
          marquesData,
          modelesData,
          proprietesData,
          typesData,
          remorquesData,
          tonnagesData,
        ] = await Promise.all([
          EnergieService.getAll(),
          LieuArretService.getAll(),
          MarqueService.getAll(),
          ModeleService.getAll(),
          ProprieteCarteGriseService.getAll(),
          TypeService.getAll(),
          RemorqueService.getAll(),
          TonnageService.getAll(),
        ]);

        setEnergies(energiesData);
        setLieux(lieuxData);
        setMarques(marquesData);
        setModeles(modelesData);
        setProprietes(proprietesData);
        setTypes(typesData);
        setRemorques(remorquesData);
        setTonnages(tonnagesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (
      [
        "energie",
        "lieuArret",
        "marque",
        "tonnage",
        "modele",
        "proprieteCarteGrise",
        "type",
        "remorque",
        "client",
      ].includes(name)
    ) {
      setFormData((prev) => ({
        ...prev,
        [name]: { id: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Effacer l'erreur quand l'utilisateur modifie le champ
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Effacer les erreurs précédentes
      setErrors({});

      await VehiculeService.create(formData);
      showHideToast("Véhicule ajouté avec succès");
      setOpenAddVehicule(false);
      setclickedVehicule(clickedvehicule + 1);
    } catch (error) {
      if (error.response && error.response.data && error.response.data.errors) {
        // Récupérer les erreurs de validation du backend
        setErrors(error.response.data.errors);
        showHideToast("Veuillez corriger les erreurs", "error");

        // Faire défiler vers le premier champ en erreur
        const firstError = Object.keys(error.response.data.errors)[0];
        const element = document.querySelector(`[name="${firstError}"]`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
          element.focus();
        }
      } else {
        console.error(error);
        showHideToast("Erreur lors de l'ajout du véhicule", "error");
      }
    }
  };

  // Fonction pour obtenir le style de bordure en fonction des erreurs
  const getInputStyle = (fieldName) => {
    return {
      width: "100%",
      padding: "10px 12px",
      borderRadius: "8px",
      border: `1px solid ${errors[fieldName] ? "#ff4444" : "#ddd"}`,
      fontSize: "14px",
      backgroundColor: "#f9f9f9",
    };
  };

  // Fonction pour obtenir le texte à afficher pour un élément
  const getDisplayText = (item) => {
    // Essayer différentes propriétés possibles pour le nom
    return (
      item.nom ||
      item.libelle ||
      item.valeur ||
      item.matricule ||
      item.designation ||
      `ID: ${item.id}`
    );
  };

 const renderSelectField = (label, name, data, displayField = "nom") => (
   <div style={{ marginBottom: "20px" }}>
     <label
       style={{
         display: "block",
         marginBottom: "8px",
         fontSize: "14px",
         color: "black",
         fontWeight: "500",
       }}
     >
       {label}
     </label>
     <select
       name={name}
       value={formData[name]?.id || ""}
       onChange={handleChange}
       disabled={loading}
       style={{
         width: "100%",
         padding: "10px 12px",
         borderRadius: "8px",
         border: `1px solid ${errors[name] ? "#ff4444" : "#ddd"}`,
         fontSize: "14px",
         backgroundColor: "#f9f9f9",
         height: "40px",
       }}
     >
       <option value="">Sélectionner...</option>
       {loading ? (
         <option value="">Chargement...</option>
       ) : (
         data.map((item) => (
           <option key={item.id} value={item.id}>
             {item[displayField] ||
               item.nom ||
               item.libelle ||
               item.valeur ||
               item.designation ||
               `ID: ${item.id}`}
           </option>
         ))
       )}
     </select>
     {errors[name] && (
       <div style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}>
         {errors[name]}
       </div>
     )}
   </div>
 );


  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <Typography>Chargement des données...</Typography>
      </Box>
    );
  }

  return (
    <div
      className="scroll-container"
      style={{
        width: "900px",
        maxHeight: "90vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#333",
            fontSize: "1.5rem",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <DirectionsCarIcon style={{ color: "#0271e0", fontSize: "32px" }} />
          Nouveau Véhicule
        </h2>
        <button
          onClick={() => setOpenAddVehicule(false)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#666",
            fontSize: "24px",
          }}
        >
          <CloseIcon />
        </button>
      </div>

      <Divider style={{ marginBottom: "25px", borderColor: "#eee" }} />

      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {/* Colonne gauche */}
          <div style={{ flex: "1", minWidth: "400px" }}>
            <h3
              style={{
                marginBottom: "15px",
                color: "#444",
                fontSize: "1.1rem",
                fontWeight: "500",
              }}
            >
              Informations générales
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Mat AX
              </label>
              <input
                name="matAX"
                value={formData.matAX}
                onChange={handleChange}
                style={getInputStyle("matAX")}
              />
              {errors.matAX && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.matAX}
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Matricule
              </label>
              <input
                name="matricule"
                value={formData.matricule}
                onChange={handleChange}
                style={getInputStyle("matricule")}
              />
              {errors.matricule && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.matricule}
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                WW
              </label>
              <input
                name="ww"
                value={formData.ww}
                onChange={handleChange}
                style={getInputStyle("ww")}
              />
              {errors.ww && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.ww}
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Numéro Châssis
              </label>
              <input
                name="numeroChasse"
                value={formData.numeroChasse}
                onChange={handleChange}
                style={getInputStyle("numeroChasse")}
              />
              {errors.numeroChasse && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.numeroChasse}
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                DMC
              </label>
              <input
                name="dmc"
                type="date"
                value={formData.dmc || ""}
                onChange={handleChange}
                style={getInputStyle("dmc")}
              />
              {errors.dmc && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.dmc}
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                TRUCK/FOURGON
              </label>
              <select
                name="typeVehicule"
                value={formData.typeVehicule}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: `1px solid ${
                    errors.typeVehicule ? "#ff4444" : "#ddd"
                  }`,
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                  height: "40px",
                }}
              >
                <option value="">Sélectionner...</option>
                <option value="FOURGON">FOURGON</option>
                <option value="FOURGON_FRIGO">FOURGON-FRIGO</option>
                <option value="TRACTEUR">TRACTEUR</option>
                <option value="TRACTEUR_FRIGO">TRACTEUR-FRIGO</option>
              </select>
              {errors.typeVehicule && (
                <div
                  style={{
                    color: "#ff4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.typeVehicule}
                </div>
              )}
            </div>
          </div>

          {/* Colonne droite */}
          <div style={{ flex: "1", minWidth: "400px" }}>
            <h3
              style={{
                marginBottom: "15px",
                color: "#444",
                fontSize: "1.1rem",
                fontWeight: "500",
              }}
            >
              Caractéristiques techniques
            </h3>

            {renderSelectField("Energie", "energie", energies, "energie")}
            {renderSelectField("Marque", "marque", marques, "marque")}
            {renderSelectField("Tonnage", "tonnage", tonnages, "tonnage")}
            {renderSelectField("Modèle", "modele", modeles, "modele")}
            {renderSelectField(
              "Propriété Carte Grise",
              "proprieteCarteGrise",
              proprietes,
              "proprieteCarteGrise"
            )}
            {renderSelectField("Type", "type", types, "type")}

            {formData.typeVehicule === "TRACTEUR" &&
              renderSelectField("Remorque", "remorque", remorques, "matricule")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            marginTop: "20px",
          }}
        >
          <button
            type="button"
            onClick={() => setOpenAddVehicule(false)}
            style={{
              padding: "10px 20px",
              marginRight: "15px",
              backgroundColor: "transparent",
              color: "#666",
              border: "1px solid #ddd",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#0271e0",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            <SaveIcon style={{ marginRight: "8px", verticalAlign: "middle" }} />
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
