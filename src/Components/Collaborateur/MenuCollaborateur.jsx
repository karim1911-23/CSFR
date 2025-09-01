import React from "react";
import WorkIcon from "@mui/icons-material/Work";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import BusinessIcon from "@mui/icons-material/Business";
import SchoolIcon from "@mui/icons-material/School";
import BuildIcon from "@mui/icons-material/Build";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import CancelIcon from "@mui/icons-material/Cancel";
import { useCollaborateur } from "../../Contexts/CollaborateurContext";

export default function MenuCollaborateur() {
  const {
    setopenModalMenu,
    setopenNewPoste,
    setopenNewSite,
    setopenNewDepartement,
    setopenNewService,
    setopenNewCategorie,
    setopenNewActivite,
  } = useCollaborateur();

  function closeModalMenu() {
    setopenModalMenu(false);
  }

  const itemStyle = {
    width: "100%",
    display: "flex",
    margin: "auto",
    marginBottom: "20px",
    padding: "10px",
    alignItems: "center",
    cursor: "pointer",
    backgroundColor: "#e2e8f0", // gris clair
    borderRadius: "8px",
    border: "1px solid #cececf",
    transition: "0.3s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  };

  const iconStyle = { fontSize: "28px", marginLeft: "15px", color: "#1e293b" };
  const textStyle = { fontSize: "20px", marginLeft: "10px", color: "#1e293b" };

  return (
    <div
      style={{
        width: "700px",
        height: "300px",
        padding: "10px",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f1f5f9", // fond clair
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
      }}
    >
      {/* Fermeture */}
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
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent:"space-evenly"
        }}
      >
        {" "}
        <div
          style={{
            width: "45%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Poste */}
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewPoste(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <WorkIcon style={iconStyle} />
            <p style={textStyle}>Poste</p>
          </div>

          {/* Site */}
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewSite(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <LocationCityIcon style={iconStyle} />
            <p style={textStyle}>Site</p>
          </div>

          {/* Département */}
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewDepartement(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <BusinessIcon style={iconStyle} />
            <p style={textStyle}>Departement</p>
          </div>
        </div>
        {/* Catégorie */}{" "}
        <div
          style={{
            width: "45%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewCategorie(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <SchoolIcon style={iconStyle} />
            <p style={textStyle}>Categorie</p>
          </div>
          {/* Activité */}
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewActivite(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <BuildIcon style={iconStyle} />
            <p style={textStyle}>Activite</p>
          </div>
          {/* Service */}
          <div
            style={itemStyle}
            onClick={() => {
              closeModalMenu();
              setopenNewService(true);
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#cbd5e1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#e2e8f0")
            }
          >
            <MiscellaneousServicesIcon style={iconStyle} />
            <p style={textStyle}>Service</p>
          </div>
        </div>
      </div>
    </div>
  );
}
