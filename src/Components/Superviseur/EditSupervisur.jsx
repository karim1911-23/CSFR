import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { Box, ToggleButton, ToggleButtonGroup } from "@mui/material";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import { Edit } from "@mui/icons-material";
import React from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { styleEditSuper } from "../../utils/Styles";
import EditToggle from "./EditToggle";
import EditPwd from "./EditPwd";

export default function EditSupervisur() {
  const [alignment, setAlignment] = React.useState("infoG");

  const { seteditSuperviseur, editSuperviseur } = useSuperviseur();

  const handleAlignment = (newAlignment) => {
    console.log("====================================");
    console.log(newAlignment);
    console.log("====================================");
    setAlignment(newAlignment);
    console.log("====================================");
    console.log(newAlignment);
    console.log("====================================");
  };
  return (
    <Box sx={styleEditSuper}>
      <div style={{ width: "100%", height: "100%" }}>
        <div
          style={{
            width: "100%",
            margin: "auto",
            display: "flex",
            alignItems: "center",
            backgroundColor: "#f1f1f1",
            borderTopLeftRadius: "10px",
            justifyContent: "space-between",
            borderTopRightRadius: "10px",
            height: "60px",
            borderBottom: "1px solid #7f7f7f",
            color: "#438d90",
          }}
        >
          <div className="flex items-center">
            <EditSquareIcon
              style={{ marginLeft: "30px", fontSize: "27px", fontWeight: 600 }}
            />
            <p
              style={{ marginLeft: "10px", fontSize: "21px", fontWeight: 600 }}
            >
              Modifier un Superviseur
            </p>
          </div>
          <CancelIcon
            style={{
              fontSize: "30px",
              cursor: "pointer",
              marginRight: "20px",
              marginTop: "5px",
            }}
            onClick={() => seteditSuperviseur(false)}
          />
        </div>
        <div style={{ width: "95%", margin: "auto" }}>
          <ToggleButtonGroup
            value={alignment}
            exclusive
            onChange={(event, newAlignment) => {
              if (newAlignment !== null) {
                handleAlignment(newAlignment);
              }
            }}
            aria-label="text alignment"
          >
            <ToggleButton
              style={{ width: "350px", height: "40px", borderRadius: 0 }}
              value="infoG"
              aria-label="left aligned"
            >
              Informations Generale
            </ToggleButton>
            <ToggleButton
              style={{ width: "350px", height: "40px", borderRadius: 0 }}
              value="editPwd"
              aria-label="centered"
            >
              Modifier Mot de passe
            </ToggleButton>
          </ToggleButtonGroup>

          <div
            style={{
              width: "100%",
              backgroundColor: "white",
            }}
          >
            {alignment === "infoG" && <EditToggle />}
            {alignment === "editPwd" && <EditPwd />}
          </div>
        </div>
      </div>
    </Box>
  );
}
