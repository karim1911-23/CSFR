import React, { useEffect, useState } from "react";
import { useClient } from "../../Contexts/ClientContexte";
import { ClientService } from "../../Services/ClientService";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";

export default function ShowClient() {
  const { showClientId, setshowClient } = useClient();
  const [client, setClient] = useState(null);

  useEffect(() => {
    async function fetchClient() {
      try {
        const data = await ClientService.getById(showClientId);
        setClient(data);
        console.log("Client chargé :", data);
      } catch (error) {
        console.error("Erreur lors du chargement du client :", error);
      }
    }

    if (showClientId) {
      fetchClient();
    }
  }, [showClientId]);

  if (!client) return null;

  const handleClose = () => {
    setshowClient(false);
  };

  return (
    <div
      style={{
        width: "800px",
        maxWidth: "90vw",
        maxHeight: "90vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        overflowY: "auto",
      }}
    >
      <IconButton
        onClick={handleClose}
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
        Détails du Client
      </h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
        {/* Colonne logo */}
        <div
          style={{
            flex: "0 0 200px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "8px",
              overflow: "hidden",
              marginBottom: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f9f9f9",
              border: "1px solid black",
            }}
          >
            <img
              src={`http://localhost:8080/api/adminuser/files/image/${client.logo}`}
              alt="Logo client"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Colonne informations */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {["nom", "telephone", "email", "cp", "ville", "adresse"].map(
              (key) => (
                <div key={key} style={{ marginBottom: "15px" }}>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#555",
                      fontWeight: "500",
                      marginBottom: "5px",
                    }}
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </p>
                  <p
                    style={{
                      padding: "10px 12px",
                      borderRadius: "8px",
                      backgroundColor: "#f9f9f9",
                      fontSize: "14px",
                      minHeight: "40px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {client[key] || (
                      <span style={{ color: "#999" }}>Non renseigné</span>
                    )}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Afficher les régions */}
      <div style={{ marginTop: "20px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#333" }}>
          Régions associées :
        </h3>
        {client.regions && client.regions.length > 0 ? (
          <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
            {client.regions.map((region) => (
              <li key={region.id} style={{ fontSize: "14px", color: "#555" }}>
                {region.nom}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: "14px", color: "#999" }}>
            Aucune région associée
          </p>
        )}
      </div>

      {/* Afficher les véhicules */}
      <div style={{ marginTop: "20px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#333" }}>
          Véhicules associés :
        </h3>
        {client.vehicules && client.vehicules.length > 0 ? (
          <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
            {client.vehicules.map((vehicule) => (
              <li key={vehicule.id} style={{ fontSize: "14px", color: "#555" }}>
                {vehicule.nom || vehicule.matAX || `Véhicule ${vehicule.id}`}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: "14px", color: "#999" }}>
            Aucun véhicule associé
          </p>
        )}
      </div>
    </div>
  );
}
