import React, { useEffect, useState } from "react";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { inputStyle } from "../../utils/Styles";
import { ClientService } from "../../Services/ClientService";
import { useClient } from "../../Contexts/ClientContexte";
import { IconButton } from "@mui/material";
import { useToast } from "../../Contexts/ToastContext";
import { VehiculeService } from "../../Services/VehiculeService";
import Select from "react-select";
import axios from "axios";


export default function EditClient() {
  const { editClientId, clickedClient, setclickedClient, seteditClient } =
    useClient();
  const [formData, setFormData] = useState({
    logo: "",
    nom: "",
    telephone: "",
    cp: "",
    ville: "",
    email: "",
    adresse: "",
    vehicules: [],
    regions: [],
  });
  const [vehiculesOptions, setVehiculesOptions] = useState([]);
  const [regionsOptions, setRegionsOptions] = useState([]);
  const [file, setFile] = useState(null);
  const [fileP, setFileP] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const { showHideToast } = useToast();
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupération des options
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
            label: v.matAX || v.immatriculation,
          }))
        );
        setRegionsOptions(
          regionsRes.data.map((r) => ({ value: r.id, label: r.nom }))
        );

        // Récupération du client
        const data = await ClientService.getById(editClientId);

        setFormData({
          logo: data.logo || "",
          nom: data.nom || "",
          telephone: data.telephone || "",
          cp: data.cp || "",
          ville: data.ville || "",
          email: data.email || "",
          adresse: data.adresse || "",
          vehicules: data.vehicules || [],
          regions: data.regions || [],
        });
        setFileP(data.logo);

        if (data.logo) {
          setLogoPreview(
            `http://localhost:8080/admin/api/files/image/${data.logo}`
          );
        }
      } catch (err) {
        console.error("Erreur de chargement :", err);
      }
    };

    if (editClientId) {
      fetchData();
    }
  }, [editClientId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "logo" && files && files[0]) {
      const file = files[0];
      setFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);

      setFormData((prev) => ({ ...prev, logo: file.name }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSelectChange = (selectedOptions, name) => {
    setFormData((prev) => ({
      ...prev,
      [name]: selectedOptions
        ? selectedOptions.map((opt) => ({ id: opt.value }))
        : [],
    }));
  };


  const handleSave = async () => {
    console.log("Données à sauvegarder :", formData);
    console.log("Fichier à uploader :", file);

    try {
      await ClientService.update({ ...formData, id: editClientId });
      if (file) {
        await ClientService.deleteImg(fileP);
        await ClientService.uploadImg(file);
      }
      setclickedClient(clickedClient + 1);
      showHideToast("Client Modifie avec succes");
      seteditClient(false);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      showHideToast("Erro lors de modification ");
    }
  };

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
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      {/*  <IconButton
        onClick={() => console.log("Fermer")}
        style={{
          position: "absolute",
          right: "15px",
          top: "15px",
          color: "#666",
        }}
      >
        <CloseIcon />
      </IconButton>
 */}
      <h2
        style={{
          marginBottom: "25px",
          color: "#333",
          fontSize: "1.5rem",
          fontWeight: "600",
        }}
      >
        Modifier le Client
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="text"
            />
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="text"
            />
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="email"
            />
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="text"
            />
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="text"
            />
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
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              type="text"
            />
          </div>
        </div>

        {/* Sélect Regions */}
        <div style={{ width: "100%" }}>
          <label>Régions</label>
          <Select
            options={regionsOptions}
            isMulti
            placeholder="Sélectionner les régions"
            onChange={(selected) => handleSelectChange(selected, "regions")}
            value={formData.regions.map((r) => ({
              value: r.id,
              label:
                regionsOptions.find((opt) => opt.value === r.id)?.label ||
                `Région ${r.id}`,
            }))}
          />
        </div>

        {/* Sélect Véhicules */}
        <div style={{ width: "100%" }}>
          <label>Véhicules</label>
          <Select
            options={vehiculesOptions}
            isMulti
            placeholder="Sélectionner les véhicules"
            onChange={(selected) => handleSelectChange(selected, "vehicules")}
            value={formData.vehicules.map((v) => ({
              value: v.id,
              label:
                vehiculesOptions.find((opt) => opt.value === v.id)?.label ||
                `Véhicule ${v.id}`,
            }))}
          />
        </div>

        {/* Logo - Pleine largeur */}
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
                border: "1px solid #ddd",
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
          {formData.logo && (
            <p style={{ marginTop: "8px", fontSize: "13px", color: "#666" }}>
              {file ? "Nouveau fichier sélectionné:" : "Logo actuel:"}{" "}
              {formData.logo}
            </p>
          )}
        </div>
      </div>

      {/* Boutons - Conservant la logique originale */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          borderTop: "1px solid #eee",
          paddingTop: "20px",
        }}
      >
        <button
          onClick={() => seteditClient(false)}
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
          <CloseIcon style={{ marginRight: "8px", verticalAlign: "middle" }} />
          Annuler
        </button>
        <button
          onClick={handleSave}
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
