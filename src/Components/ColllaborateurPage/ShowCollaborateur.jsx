import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { useCollaborateur } from "../../Contexts/CollaborateurContext";
import { useCollaborateurPage } from "../../Contexts/CollaborateurPage";
import { CollaborateurService } from "../../Services/CollaborateurService";

export default function ShowCollaborateur() {
  const { showCollabId, setShowCollab } = useCollaborateurPage();
  const [collab, setCollab] = useState(null);

  useEffect(() => {
    async function fetchData() {
      if (!showCollabId) return;
      try {
        const data = await CollaborateurService.getById(showCollabId);
        setCollab(data);
        console.log('====================================');
        console.log(data);
        console.log('====================================');
      } catch (error) {
        console.error("Erreur chargement collaborateur", error);
      }
    }
    fetchData();
  }, [showCollabId]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";

    // Cas du format dd.MM.yyyy
    const parts = dateString.split(".");
    if (parts.length === 3) {
      const [day, month, year] = parts;
      return `${day}/${month}/${year}`; // ou tu peux aussi inverser l'ordre si besoin
    }

    return dateString; // si jamais c'est déjà un format valide
  };


  const getRelationName = (relation) => {
    if (!relation) return "-";
    return relation.nom || relation.libelle || relation.name || "-";
  };

  if (!collab)
    return (
      <div
        style={{
          width: "800px",
          padding: "40px",
          textAlign: "center",
          color: "#666",
        }}
      >
        Chargement en cours...
      </div>
    );

  return (
    <div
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
      <IconButton
        onClick={() => setShowCollab(false)}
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
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#0271e0",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
          }}
        >
          {collab.nom?.charAt(0)}
          {collab.prenom?.charAt(0)}
        </span>
        Détails du Collaborateur: {collab.prenom} {collab.nom}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          marginBottom: "30px",
        }}
      >
        {/* Colonne gauche - Informations personnelles */}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h3
            style={{
              marginBottom: "20px",
              color: "#0271e0",
              fontSize: "1.1rem",
              fontWeight: "600",
              borderBottom: "2px solid #0271e0",
              paddingBottom: "8px",
            }}
          >
            Informations Personnelles
          </h3>

          {[
            { label: "Matricule", value: collab.matricule },
            { label: "Nom", value: collab.nom },
            { label: "Prénom", value: collab.prenom },
            { label: "CIN", value: collab.cin },
            { label: "CNSS", value: collab.cnss },
            { label: "CTR", value: collab.ctr },
            {
              label: "Date de naissance",
              value: formatDate(collab.dateNaissance),
            },
            {
              label: "Statut",
              value: collab.isActive ? (
                <span style={{ color: "#2e7d32", fontWeight: "500" }}>
                  Actif
                </span>
              ) : (
                <span style={{ color: "#d32f2f", fontWeight: "500" }}>
                  Inactif
                </span>
              ),
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                marginBottom: "12px",
                fontSize: "14px",
              }}
            >
              <div
                style={{
                  flex: "0 0 150px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {item.label} :
              </div>
              <div style={{ color: "#333" }}>{item.value || "-"}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h3
            style={{
              marginBottom: "20px",
              color: "#0271e0",
              fontSize: "1.1rem",
              fontWeight: "600",
              borderBottom: "2px solid #0271e0",
              paddingBottom: "8px",
            }}
          >
            Informations Professionnelles
          </h3>

          {[
            { label: "Activité", value: collab.activite?.activite || "-" },
            { label: "Poste", value: collab.poste?.poste || "-" },
            {
              label: "Département",
              value: collab.departement?.departement || "-",
            },
            { label: "Site", value: collab.site?.site || "-" },
            { label: "Catégorie", value: collab.categorie?.categorie || "-" },
            { label: "Service", value: collab.service?.service || "-" },
            { label: "Motif Depart", value: collab?.motifDepart || "-" },
            { label: "STC", value: collab?.stc || "-" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                marginBottom: "12px",
                fontSize: "14px",
              }}
            >
              <div
                style={{
                  flex: "0 0 150px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                {item.label} :
              </div>
              <div style={{ color: "#333" }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Dates importantes */}
      <div
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          marginBottom: "30px",
        }}
      >
        <h3
          style={{
            marginBottom: "20px",
            color: "#0271e0",
            fontSize: "1.1rem",
            fontWeight: "600",
            borderBottom: "2px solid #0271e0",
            paddingBottom: "8px",
          }}
        >
          Dates Importantes
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div>
            {[
              { label: "Date d'embauche", value: formatDate(collab.dateEmb) },
              { label: "Date d'ancienneté", value: formatDate(collab.dateAnc) },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  marginBottom: "12px",
                  fontSize: "14px",
                }}
              >
                <div
                  style={{
                    flex: "0 0 150px",
                    color: "#555",
                    fontWeight: "500",
                  }}
                >
                  {item.label} :
                </div>
                <div style={{ color: "#333" }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div>
            <div
              style={{
                display: "flex",
                marginBottom: "12px",
                fontSize: "14px",
              }}
            >
              <div
                style={{
                  flex: "0 0 150px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Date de départ :
              </div>
              <div
                style={{
                  color: collab.dateDepart ? "#d32f2f" : "#333",
                  fontWeight: collab.dateDepart ? "500" : "normal",
                }}
              >
                {formatDate(collab.dateDepart)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Détails des relations */}
      {/* <div
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <h3
          style={{
            marginBottom: "20px",
            color: "#0271e0",
            fontSize: "1.1rem",
            fontWeight: "600",
            borderBottom: "2px solid #0271e0",
            paddingBottom: "8px",
          }}
        >
          Détails des Relations
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          {[
            { relation: collab.activite, label: "Activité" },
            { relation: collab.poste, label: "Poste" },
            { relation: collab.departement, label: "Département" },
            { relation: collab.site, label: "Site" },
            { relation: collab.categorie, label: "Catégorie" },
            { relation: collab.service, label: "Service" },
          ]
            .filter((item) => item.relation)
            .map((item, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "white",
                  padding: "15px",
                  borderRadius: "8px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    color: "#0271e0",
                    marginBottom: "10px",
                    fontSize: "14px",
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: "13px", marginBottom: "5px" }}>
                  <span style={{ color: "#666" }}>ID:</span> {item.relation.id}
                </div>
                <div style={{ fontSize: "13px" }}>
                  <span style={{ color: "#666" }}>Nom:</span>{" "}
                  {getRelationName(item.relation)}
                </div>
              </div>
            ))}
        </div>
      </div> */}
    </div>
  );
}
