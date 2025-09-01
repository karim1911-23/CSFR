import React from "react";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BrandingWatermarkIcon from "@mui/icons-material/BrandingWatermark";
import ModelTrainingIcon from "@mui/icons-material/ModelTraining";
import CategoryIcon from "@mui/icons-material/Category";
import ScaleIcon from "@mui/icons-material/Scale";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import AssignmentIcon from "@mui/icons-material/Assignment";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CancelIcon from "@mui/icons-material/Cancel";
import { useVehicule } from "../../Contexts/VehiculeContext";

export default function MenuVehicule() {
  const {
    setopenModalMenu,
    setopenNewMarque,
    setopenNewModele,
    setopenNewType,
    setopenNewTonnage,
    setopenNewEnergie,
    setopenNewProprieteCarteGrise,
    setopenNewLieuArret,
  } = useVehicule();

  function closeModalMenu() {
    setopenModalMenu(false);
  }

  const itemStyle = {
    width: "100%",
    display: "flex",
    margin: "auto",
    marginBottom: "20px", // Ajouté marginBottom comme dans MenuCollaborateur
    padding: "10px", // padding réduit à 10px
    alignItems: "center",
    cursor: "pointer",
    backgroundColor: "#e2e8f0",
    borderRadius: "8px",
    border: "1px solid #cececf",
    transition: "0.3s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  };

  const iconStyle = { fontSize: "28px", marginLeft: "15px", color: "#1e293b" }; // marginLeft aligné avec MenuCollaborateur
  const textStyle = { fontSize: "20px", marginLeft: "10px", color: "#1e293b" }; // fontSize et marginLeft alignés

  return (
    <div
      style={{
        width: "700px", // même largeur que MenuCollaborateur
        height: "400px", // même hauteur
        padding: "10px", // padding identique
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f1f5f9",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        boxSizing: "border-box",
      }}
    >
      {/* Header avec fermeture */}
      <div
        style={{
          width: "95%",
          display: "flex",
          margin: "auto",
          justifyContent: "end",
        }}
      >
        <CancelIcon
          style={{
            fontSize: "29px",
            cursor: "pointer",
            color: "#334155",
            marginBottom: "10px",
          }}
          onClick={closeModalMenu}
        />
      </div>

      {/* Contenu principal */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-evenly", // comme MenuCollaborateur
          flex: 1,
          boxSizing: "border-box",
        }}
      >
        {/* Colonne gauche */}
        <div
          style={{
            width: "45%", // même que MenuCollaborateur
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
          }}
        >
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewMarque(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <BrandingWatermarkIcon style={iconStyle} />
            <p style={textStyle}>Marque</p>
          </div>

          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewModele(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <ModelTrainingIcon style={iconStyle} />
            <p style={textStyle}>Modèle</p>
          </div>

          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewType(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <CategoryIcon style={iconStyle} />
            <p style={textStyle}>Type</p>
          </div>

          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewTonnage(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <ScaleIcon style={iconStyle} />
            <p style={textStyle}>Tonnage</p>
          </div>
        </div>

        {/* Colonne droite */}
        <div
          style={{
            width: "45%",
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{ ...itemStyle, marginTop: "16px" }}
            onClick={() => {
              closeModalMenu();
              setopenNewEnergie(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <LocalGasStationIcon style={iconStyle} />
            <p style={textStyle}>Énergie</p>
          </div>

          <div
            style={{ ...itemStyle, marginTop: "23px" }}
            onClick={() => {
              closeModalMenu();
              setopenNewProprieteCarteGrise(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <AssignmentIcon style={iconStyle} />
            <p style={textStyle}>Propriété Carte Grise</p>
          </div>

          <div
            style={{ ...itemStyle, marginTop: "18px" }}
            onClick={() => {
              closeModalMenu();
              setopenNewLieuArret(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <LocationOnIcon style={iconStyle} />
            <p style={textStyle}>Lieu d'arrêt</p>
          </div>
        </div>
      </div>
    </div>
  );
}
