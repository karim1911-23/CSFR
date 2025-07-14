import React from "react";
import BusinessIcon from "@mui/icons-material/Business";
import AddIcon from "@mui/icons-material/Add";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import TableSuperviseur from "../Components/Superviseur/TableSuperviseur";
import TableClient from "../Components/Client/TableClient";

export default function Vehicule() {
  const handleOpen = () => {
    // Ouvre un modal ou autre logique
    console.log("Ajouter client");
  };

  return (
    <div style={{ width: "100%", height: "100%" }}>
      {/* En-tête */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <BusinessIcon
            style={{
              fontSize: "37px",
              marginLeft: "30px",
              marginRight: "20px",
              marginTop: "15px",
              color: "#740909",
            }}
          />
          <p
            style={{
              fontSize: "28px",
              marginTop: "15px",
              fontWeight: 600,
            }}
          >
            Gestion des Vehicules
          </p>
        </div>
      </div>

      {/* Contenu principal */}
      <div
        style={{
          width: "95%",
          margin: "auto",
          height: "470px",
          marginTop: "30px",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
          boxShadow: "13px 10px 20px 12px rgba(0, 0, 0, 0.2)",
        }}
      >
        {/* Header de section */}
        <div
          style={{
            background: "linear-gradient(to right, #0271e0,#7193b5)",
            width: "100%",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "60px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Titre */}
            <div
              style={{ display: "flex", alignItems: "center", color: "white" }}
            >
              <FormatListBulletedIcon
                style={{ marginLeft: "20px", fontSize: "24px" }}
              />
              <p
                style={{
                  fontSize: "20px",
                  marginLeft: "20px",
                  fontWeight: 400,
                }}
              >
                Liste des Vehicules
              </p>
            </div>

            {/* Barre de recherche */}
            <input
              style={{
                width: "200px",
                height: "60%",
                marginLeft: "auto",
                marginRight: "10px",
                border: "1px solid #adadad",
                outline: "none",
                padding: "10px",
                borderRadius: "4px",
                fontSize: "15px",
              }}
              placeholder="Rechercher ..."
            />

            {/* Bouton Ajouter */}
            <button
              style={{
                width: "100px",
                height: "60%",
                marginRight: "20px",
                backgroundColor: "white",
                borderRadius: "3px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
              }}
              onClick={handleOpen}
            >
              <AddIcon /> Ajouter
            </button>
          </div>
        </div>

        {/* Table */}
        <div
          style={{
            backgroundColor: "green",
            width: "97%",
            margin: "auto",
            marginTop: "20px",
          }}
        >
          <TableClient />
        </div>
      </div>
    </div>
  );
}
