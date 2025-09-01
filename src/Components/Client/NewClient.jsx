import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import { useEffect, useState } from "react";
import { ClientService } from "../../Services/ClientService";
import { IconButton } from "@mui/material";
import { useClient } from "../../Contexts/ClientContexte";
import Select from "react-select";

import { useToast } from "../../Contexts/ToastContext";
import { VehiculeService } from "../../Services/VehiculeService";
import axios from "axios";

export default function NewClient() {
  const [formData, setFormData] = useState({
    logo: null,
    nom: "",
    telephone: "",
    cp: "",
    ville: "",
    email: "",
    adresse: "",
    vehicules: [],
    regions: [],
  });
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const { clickedClient, setclickedClient, openAdd, setOpenAdd } = useClient();
  const { showHideToast } = useToast();
  const [vehiculesOptions, setVehiculesOptions] = useState([]);
  const [regionsOptions, setRegionsOptions] = useState([]);
  const [errors, setErrors] = useState({});

  // Charger les options regions et vehicules
  useEffect(() => {
    const fetchData = async () => {
      try {
        const vehiculesRes = await VehiculeService.getAll();
        const regionsRes = await axios.get(
          process.env.REACT_APP_API_URL + "api/admin/region/all",
          {
            headers: {
              Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            },
          }
        );

        setVehiculesOptions(
          vehiculesRes.map((v) => ({
            value: v.id,
            label: v.matricule || v.matricule,
          }))
        );
        setRegionsOptions(
          regionsRes.data.map((r) => ({ value: r.id, label: r.nom }))
        );
      } catch (error) {
        console.error("Erreur chargement des listes :", error);
      }
    };
    fetchData();
  }, []);


  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "logo" && files?.length > 0) {
      const file = files[0];
      setLogoFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);

      setFormData((prev) => ({
        ...prev,
        [name]: file.name,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      // Effacer l'erreur quand l'utilisateur modifie le champ
      if (errors[name]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    }
  };

  const handleSelectChange = (selectedOptions, name) => {
    setFormData((prev) => ({
      ...prev,
      [name]: selectedOptions
        ? selectedOptions.map((opt) => ({ id: opt.value }))
        : [],
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async () => {
    try {
      // Effacer les erreurs précédentes
      setErrors({});

      const response = await ClientService.create(formData);

      if (logoFile) {
        await ClientService.uploadImg(logoFile);
      }

      setclickedClient(clickedClient + 1);
      showHideToast("Client Ajouté avec succès");
      setOpenAdd(!openAdd);
      setFormData({});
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
        console.log(error);
        showHideToast("Erreur lors de l'ajout", "error");
      }
    }
  };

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

  // Style personnalisé pour les selects avec erreur
  const customSelectStyles = (hasError) => ({
    control: (base) => ({
      ...base,
      borderColor: hasError ? "#ff4444" : "#ddd",
      "&:hover": {
        borderColor: hasError ? "#ff4444" : "#ddd",
      },
      minHeight: "42px",
    }),
    placeholder: (base) => ({
      ...base,
      fontSize: "14px",
      color: "#999",
    }),
  });

  return (
    <div
      className="scroll-container"
      style={{
        width: "800px",
        maxHeight: "90vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
        overflowY: "auto",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#333",
          fontSize: "1.5rem",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <AddBusinessIcon style={{ color: "#0271e0", fontSize: "32px" }} />
        Ajouter un Client
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Colonne gauche */}
        <div style={{ flex: "1", minWidth: "300px" }}>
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
              Nom
            </label>
            <input
              name="nom"
              onChange={handleChange}
              value={formData.nom}
              style={getInputStyle("nom")}
              type="text"
              required
            />
            {errors.nom && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.nom}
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
              Téléphone
            </label>
            <input
              name="telephone"
              onChange={handleChange}
              value={formData.telephone}
              style={getInputStyle("telephone")}
              type="text"
              required
            />
            {errors.telephone && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.telephone}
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
              Email
            </label>
            <input
              name="email"
              onChange={handleChange}
              value={formData.email}
              style={getInputStyle("email")}
              type="email"
              required
            />
            {errors.email && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.email}
              </div>
            )}
          </div>
        </div>

        {/* Colonne droite */}
        <div style={{ flex: "1", minWidth: "300px" }}>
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
              Code Postal
            </label>
            <input
              name="cp"
              onChange={handleChange}
              value={formData.cp}
              style={getInputStyle("cp")}
              type="text"
            />
            {errors.cp && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.cp}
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
              Ville
            </label>
            <input
              name="ville"
              onChange={handleChange}
              value={formData.ville}
              style={getInputStyle("ville")}
              type="text"
              required
            />
            {errors.ville && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.ville}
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
              Adresse
            </label>
            <input
              name="adresse"
              onChange={handleChange}
              value={formData.adresse}
              style={getInputStyle("adresse")}
              type="text"
              required
            />
            {errors.adresse && (
              <div
                style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.adresse}
              </div>
            )}
          </div>
        </div>

        {/* Sélect Regions */}
        <div style={{ width: "100%", marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#555",
              fontWeight: "500",
            }}
          >
            Régions
          </label>
          <Select
            options={regionsOptions}
            isMulti
            placeholder="Sélectionner les régions"
            onChange={(selected) => handleSelectChange(selected, "regions")}
            styles={customSelectStyles(errors.regions)}
          />
          {errors.regions && (
            <div
              style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
            >
              {errors.regions}
            </div>
          )}
        </div>

        {/* Sélect Véhicules */}
        <div style={{ width: "100%", marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#555",
              fontWeight: "500",
            }}
          >
            Véhicules
          </label>
          <Select
            options={vehiculesOptions}
            isMulti
            placeholder="Sélectionner les véhicules"
            onChange={(selected) => handleSelectChange(selected, "vehicules")}
            styles={customSelectStyles(errors.vehicules)}
          />
          {errors.vehicules && (
            <div
              style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
            >
              {errors.vehicules}
            </div>
          )}
        </div>

        {/* Logo */}
        <div style={{ width: "100%", marginTop: "10px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#555",
              fontWeight: "500",
            }}
          >
            Logo
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <input
              name="logo"
              type="file"
              accept="image/*"
              onChange={handleChange}
              style={{
                width: "100%",
                maxWidth: "300px",
                padding: "10px",
                border: `1px solid ${errors.logo ? "#ff4444" : "#ddd"}`,
                borderRadius: "8px",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
            />
            {logoPreview && (
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: "1px solid #eee",
                }}
              >
                <img
                  src={logoPreview}
                  alt="Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            )}
          </div>
          {errors.logo && (
            <div
              style={{ color: "#ff4444", fontSize: "12px", marginTop: "4px" }}
            >
              {errors.logo}
            </div>
          )}
          {formData.logo && !errors.logo && (
            <div style={{ marginTop: "8px", fontSize: "13px", color: "#666" }}>
              Fichier sélectionné: {formData.logo}
            </div>
          )}
        </div>
      </div>

      {/* Boutons */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          borderTop: "1px solid #eee",
          paddingTop: "20px",
        }}
      >
        <button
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
          onClick={() => setOpenAdd(!openAdd)}
        >
          Annuler
        </button>
        <button
          onClick={handleSubmit}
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
          Sauvegarder
        </button>
      </div>
    </div>
  );
}
