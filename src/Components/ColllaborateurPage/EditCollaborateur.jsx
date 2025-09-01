import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { useCollaborateurPage } from "../../Contexts/CollaborateurPage";
import { ActiviteService } from "../../Services/Collaborateur/ActiviteService";
import { PosteService } from "../../Services/Collaborateur/PosteService";
import { DepartementService } from "../../Services/Collaborateur/DepartementService";
import { SiteService } from "../../Services/Collaborateur/SiteService";
import { CategorieService } from "../../Services/Collaborateur/CategorieService";
import { ServiceCollabService } from "../../Services/Collaborateur/ServiceCollabService";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { useToast } from "../../Contexts/ToastContext";

export default function EditCollaborateur() {
  const { editCollabId, setEditCollab, clickedCollab, setclickedCollab } =
    useCollaborateurPage();
  const { showHideToast } = useToast();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    cin: "",
    cnss: "",
    ctr: "",
    motifDepart: "",
    stc: "",
    dateDepart: "",
    dateAnc: "",
    dateEmb: "",
    dateNaissance: "",
    activite: null,
    poste: null,
    departement: null,
    site: null,
    categorie: null,
    service: null,
    matricule: "",
  });

  const [activites, setActivites] = useState([]);
  const [postes, setPostes] = useState([]);
  const [departements, setDepartements] = useState([]);
  const [sites, setSites] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchSelectData = async () => {
      try {
        const [
          activitesData,
          postesData,
          departementsData,
          sitesData,
          categoriesData,
          servicesData,
        ] = await Promise.all([
          ActiviteService.getAll(),
          PosteService.getAll(),
          DepartementService.getAll(),
          SiteService.getAll(),
          CategorieService.getAll(),
          ServiceCollabService.getAll(),
        ]);

        setActivites(activitesData);
        setPostes(postesData);
        setDepartements(departementsData);
        setSites(sitesData);
        setCategories(categoriesData);
        setServices(servicesData);
      } catch (error) {
        console.error("Erreur lors du chargement des données", error);
      }
    };

    fetchSelectData();
  }, []);

  useEffect(() => {
    async function fetchData() {
      if (!editCollabId) return;
      try {
        const data = await CollaborateurService.getById(editCollabId);

        // Fonction utilitaire pour convertir "24.08.1977" -> "1977-08-24"
        const parseDate = (dateStr) => {
          if (!dateStr) return "";
          if (dateStr.includes(".")) {
            const [day, month, year] = dateStr.split(".");
            return `${year}-${month}-${day}`;
          }
          if (dateStr.includes("T")) {
            return dateStr.split("T")[0]; // ancien format ISO
          }
          return dateStr;
        };

        setFormData({
          nom: data.nom || "",
          prenom: data.prenom || "",
          cin: data.cin || "",
          cnss: data.cnss || "",
          ctr: data.ctr || "",
          dateDepart: parseDate(data.dateDepart),
          dateAnc: parseDate(data.dateAnc),
          dateEmb: parseDate(data.dateEmb),
          dateNaissance: parseDate(data.dateNaissance),
          activite: data.activite || null,
          poste: data.poste || null,
          departement: data.departement || null,
          site: data.site || null,
          categorie: data.categorie || null,
          service: data.service || null,
          matricule: data.matricule || "",
          motifDepart: data.motifDepart || "",
          stc: data.stc || "",
        });
      } catch (error) {
        console.error("Erreur chargement collaborateur", error);
      }
    }
    fetchData();
  }, [editCollabId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
  };

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    const selectedValue = value === "" ? null : { id: parseInt(value) };
    setFormData((f) => ({ ...f, [name]: selectedValue }));
  };

  const handleSubmit = async () => {
    const formatDate = (dateStr) => {
      if (!dateStr) return "";
      const [year, month, day] = dateStr.split("-");
      return `${day}.${month}.${year}`;
    };

    try {
      await CollaborateurService.update({
        id: editCollabId,
        ...formData,
        dateDepart: formatDate(formData.dateDepart),
        dateAnc: formatDate(formData.dateAnc),
        dateEmb: formatDate(formData.dateEmb),
        dateNaissance: formatDate(formData.dateNaissance),
      });
      setEditCollab(false);
      showHideToast("Collaborateur mis à jour avec succès");
      setclickedCollab(clickedCollab + 1);
    } catch (error) {
      showHideToast("Erreur mise à jour collaborateur", "error");
    }
  };

  const inputFields = [
    { label: "Matricule", name: "matricule" },
    { label: "Nom", name: "nom" },
    { label: "Prénom", name: "prenom" },
    { label: "CIN", name: "cin" },
    { label: "CNSS", name: "cnss" },
    { label: "CTR", name: "ctr" },
    { label: "Date ancienneté", name: "dateAnc", type: "date" },
    { label: "Date embauche", name: "dateEmb", type: "date" },
    { label: "Date naissance", name: "dateNaissance", type: "date" },
    ...(formData.dateDepart
      ? [
          { label: "Date départ", name: "dateDepart", type: "date" },
          { label: "Motif départ", name: "motifDepart" },
          { label: "STC", name: "stc" },
        ]
      : [{ label: "Date départ", name: "dateDepart", type: "date" }]),
  ];

  const selectFields = [
    { label: "Activité", name: "activite", options: activites },
    { label: "Poste", name: "poste", options: postes },
    { label: "Département", name: "departement", options: departements },
    { label: "Site", name: "site", options: sites },
    { label: "Catégorie", name: "categorie", options: categories },
    { label: "Service", name: "service", options: services },
  ];

    const getDisplayText = (option, fieldName) => {
      if (!option) return "";

      switch (fieldName) {
        case "activite":
          return option.activite || `ID: ${option.id}`;
        case "poste":
          return option.poste || option.nom || `ID: ${option.id}`;
        case "departement":
          return option.departement || option.libelle || `ID: ${option.id}`;
        case "site":
          return option.site || option.libelle || `ID: ${option.id}`;
        case "categorie":
          return option.categorie || option.libelle || `ID: ${option.id}`;
        case "service":
          return option.service || option.libelle || `ID: ${option.id}`;
        default:
          return (
            option.nom ||
            option.libelle ||
            option.energie ||
            option.marque ||
            `ID: ${option.id}`
          );
      }
    };

  return (
    <div
      className="scroll-container"
      style={{
        width: "100%",
        maxHeight: "100%",
        padding: "20px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
      }}
    >
      <IconButton
        onClick={() => setEditCollab(false)}
        style={{
          position: "absolute",
          right: "15px",
          top: "15px",
          color: "#666",
        }}
      >
        <CloseIcon />
      </IconButton>

      <h2
        style={{
          marginBottom: "25px",
          color: "#333",
          fontSize: "1.5rem",
          fontWeight: "600",
        }}
      >
        Modifier un Collaborateur
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "30px",
          maxHeight: "65vh",
          overflowY: "auto",
          paddingRight: "10px",
        }}
      >
        {/* Input fields - left column */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          {inputFields.slice(0, 5).map(({ label, name, type }) => (
            <div key={name} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {label}
              </label>
              <input
                type={type || "text"}
                name={name}
                value={formData[name] || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  transition: "border 0.3s",
                  backgroundColor: "#f9f9f9",
                }}
              />
            </div>
          ))}
        </div>

        {/* Input fields - right column */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          {inputFields.slice(5).map(({ label, name, type }) => (
            <div
              key={name}
              style={{
                marginBottom: "20px",
                display:
                  name === "motifDepart" || name === "stc"
                    ? formData.dateDepart
                      ? "block"
                      : "none"
                    : "block",
              }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {label}
              </label>
              <input
                type={type || "text"}
                name={name}
                value={formData[name] || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  transition: "border 0.3s",
                  backgroundColor: "#f9f9f9",
                }}
              />
            </div>
          ))}
        </div>

        {/* Select fields - left column */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          {selectFields.slice(0, 3).map(({ label, name, options }) => (
            <div key={name} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {label}
              </label>
              <select
                name={name}
                value={formData[name]?.id || ""}
                onChange={handleSelectChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                  appearance: "none",
                  backgroundImage:
                    "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                  backgroundSize: "1em",
                }}
              >
                <option value="">Sélectionner {label.toLowerCase()}</option>
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {getDisplayText(option, name)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Select fields - right column */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          {selectFields.slice(3).map(({ label, name, options }) => (
            <div key={name} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {label}
              </label>
              <select
                name={name}
                value={formData[name]?.id || ""}
                onChange={handleSelectChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                  appearance: "none",
                  backgroundImage:
                    "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                  backgroundSize: "1em",
                }}
              >
                <option value="">Sélectionner {label.toLowerCase()}</option>
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {getDisplayText(option, name)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          borderTop: "1px solid #eee",
          paddingTop: "20px",
        }}
      >
        <button
          onClick={() => setEditCollab(false)}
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
            transition: "all 0.2s",
            ":hover": {
              backgroundColor: "#f5f5f5",
            },
          }}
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
            transition: "background-color 0.2s",
            ":hover": {
              backgroundColor: "#0260c0",
            },
          }}
        >
          Mettre à jour
        </button>
      </div>
    </div>
  );
}
