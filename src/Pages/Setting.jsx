import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import React, { useState } from "react";
import Collaborateur from "../Components/Collaborateur/Collaborateur";
import Vehicule from "../Components/Vehicule/Vehicule";

export default function Setting() {
  const [alignment, setAlignment] = useState("Collaborateur");

  const handleAlignment = (event, newAlignment) => {
    if (newAlignment !== null) setAlignment(newAlignment);
  };

  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#efefef" }}>
      <div style={{ width: "100%" }}>
        <div style={{ width: "100%" }}>
          <ToggleButtonGroup
            value={alignment}
            exclusive
            onChange={handleAlignment}
            aria-label="text alignment"
            sx={{
              marginTop: "30px",
              marginLeft: "10px",
              border: "none",
              backgroundColor: "transparent",
            }}
          >
            {["Collaborateur", "Vehicule"].map((val) => (
              <ToggleButton
                key={val}
                value={val}
                aria-label={`${val} aligned`}
                disableRipple
                sx={{
                  border: "none",
                  backgroundColor: "transparent",
                  borderRadius: 0,
                  boxShadow: "none",
                  "&.Mui-selected": {
                    borderBottom: "2px solid #3B82F6",
                    backgroundColor: "transparent",
                    fontWeight: "bold", // Ajout du fontWeight ici
                  },
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                  textTransform: "uppercase",
                }}
              >
                {val}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <div
            style={{
              width: "98%",
              position: "relative",
              margin: "auto",
              marginTop: "10px",
            }}
          >
            {alignment === "Collaborateur" && <Collaborateur />}
            <div
              style={{
                width: "100%",
              }}
            >
              {" "}
              {alignment === "Vehicule" && <Vehicule/>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
