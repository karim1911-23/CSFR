import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { SuperviseurService } from "../../Services/SuperviseurService";

export default function ShowSuperviseur() {
  const { showSuperviseurId, setshowSuperviseur } = useSuperviseur();
  const [superviseur, setSuperviseur] = useState(null);

  useEffect(() => {
    if (showSuperviseurId) {
      SuperviseurService.getById(showSuperviseurId)
        .then((data) => setSuperviseur(data))
        .catch((err) =>
          console.error("Erreur lors du chargement du superviseur", err)
        );
    }
  }, [showSuperviseurId]);

  if (!superviseur)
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
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <IconButton
        onClick={() => setshowSuperviseur(false)}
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
          {superviseur.nom?.charAt(0)}
          {superviseur.prenom?.charAt(0)}
        </span>
        Détails du Superviseur: {superviseur.prenom} {superviseur.nom}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          marginBottom: "30px",
        }}
      >
        {/* Infos personnelles */}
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
            { label: "Nom", value: superviseur.nom },
            { label: "Prénom", value: superviseur.prenom },
            { label: "Téléphone", value: superviseur.telephone },
            {
              label: "Client",
              value: superviseur.client ? superviseur.client.nom : "-",
            },
          ].map((item, idx) => (
            <div
              key={idx}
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

        {/* Infos professionnelles */}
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
            Affectations
          </h3>

          {/* Liste des régions */}
          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                marginBottom: "10px",
                fontWeight: "500",
                color: "#555",
              }}
            >
              Régions :
            </div>
            <ul style={{ paddingLeft: "20px", margin: 0 }}>
              {(superviseur.regions || []).map((r, idx) => (
                <li key={idx} style={{ fontSize: "14px", color: "#333" }}>
                  {r.nom}
                </li>
              ))}
            </ul>
          </div>

          {/* Liste des véhicules */}
          <div>
            <div
              style={{
                marginBottom: "10px",
                fontWeight: "500",
                color: "#555",
              }}
            >
              Véhicules :
            </div>
            <ul style={{ paddingLeft: "20px", margin: 0 }}>
              {(superviseur.vehicules || []).map((v) => (
                <li key={v.id} style={{ fontSize: "14px", color: "#333" }}>
                  {v.matAX}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
