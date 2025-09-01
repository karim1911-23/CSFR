import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import React from "react";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import EditToggle from "./EditToggle";
import EditPwd from "./EditPwd";
import { Box, ToggleButton, ToggleButtonGroup } from "@mui/material";

export default function EditSupervisur() {
  const [alignment, setAlignment] = React.useState("infoG");
  const { seteditSuperviseur } = useSuperviseur();

  const handleAlignment = (newAlignment) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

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
        width: 800,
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
          <EditSquareIcon style={{ color: "#0271e0", fontSize: "32px" }} />
          Modifier un Superviseur
        </h2>
        <button
          onClick={() => seteditSuperviseur(false)}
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

      <div
        style={{ borderBottom: "1px solid #eee", marginBottom: "25px" }}
      ></div>

      <ToggleButtonGroup
        value={alignment}
        exclusive
        onChange={(event, newAlignment) => handleAlignment(newAlignment)}
        aria-label="text alignment"
        style={{
          width: "100%",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          overflow: "hidden",
          marginBottom: "20px",
        }}
      >
        <ToggleButton
          value="infoG"
          aria-label="Informations Générales"
          style={{
            flex: 1,
            height: "45px",
            backgroundColor: alignment === "infoG" ? "#0271e0" : "transparent",
            color: alignment === "infoG" ? "white" : "#555",
            fontSize: "14px",
            fontWeight: "500",
            border: "none",
            textTransform: "none",
          }}
        >
          Informations Générales
        </ToggleButton>

        <ToggleButton
          value="editPwd"
          aria-label="Modifier Mot de Passe"
          style={{
            flex: 1,
            height: "45px",
            backgroundColor:
              alignment === "editPwd" ? "#0271e0" : "transparent",
            color: alignment === "editPwd" ? "white" : "#555",
            fontSize: "14px",
            fontWeight: "500",
            border: "none",
            textTransform: "none",
          }}
        >
          Modifier mot de passe
        </ToggleButton>
      </ToggleButtonGroup>

      <div style={{ width: "100%" }}>
        {alignment === "infoG" && <EditToggle />}
        {alignment === "editPwd" && <EditPwd />}
      </div>
    </div>
  );
}
