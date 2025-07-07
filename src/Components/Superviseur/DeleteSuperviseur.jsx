import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { buttonContainerStyle, buttonStyle, style } from "../../utils/Styles";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";

export default function DeleteSuperviseur() {
  const { setdeleteSuperviseur } = useSuperviseur();
  return (
    <>
      <Box sx={style}>
        <Typography variant="h5" id="confirm-deletion-title" gutterBottom>
          Confirmer la suppression
        </Typography>
        <Typography
          style={{ marginTop: "20px" }}
          variant="body1"
          id="confirm-deletion-description"
          gutterBottom
        >
          Êtes-vous sûr de vouloir supprimer ce Superviseur{" "}
          <strong>superviseur</strong> ?
        </Typography>
        <Box sx={buttonContainerStyle}>
          <Button
            sx={buttonStyle}
            variant="outlined"
            onClick={() => setdeleteSuperviseur(false)}
            // Button color based on mode
          >
            Annuler
          </Button>
          <Button
            sx={{ ...buttonStyle, marginRight: 0 }}
            variant="contained"
            color="error"
          >
            Supprimer
          </Button>
        </Box>
      </Box>
    </>
  );
}
