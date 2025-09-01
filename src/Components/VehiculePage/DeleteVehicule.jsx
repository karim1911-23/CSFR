import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { VehiculeService } from "../../Services/VehiculeService";
import { useToast } from "../../Contexts/ToastContext";

export default function DeleteVehicule() {
  const {
    deletevehiculeId,
    setDeleteVehicule,
    clickedvehicule,
    setclickedVehicule,
  } = useVehiculePage();
  const { showHideToast } = useToast();

  const handleDelete = async () => {
    try {
      await VehiculeService.delete(deletevehiculeId);
      setDeleteVehicule(false);
      setclickedVehicule(clickedvehicule + 1);
      showHideToast("Vehicule supprimer avec succes ");
    } catch (error) {
      console.error("Erreur lors de la suppression du véhicule :", error);
      showHideToast("Erreur lors de la suppression ", "error");
    }
  };

  return (
    <div
      style={{
        width: "500px",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <IconButton
        onClick={() => setDeleteVehicule(false)}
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
          marginBottom: "20px",
          color: "#333",
          fontSize: "1.5rem",
          fontWeight: "600",
        }}
      >
        Confirmer la suppression
      </h2>

      <p
        style={{
          marginBottom: "30px",
          color: "#555",
          fontSize: "15px",
          lineHeight: "1.5",
        }}
      >
        Voulez-vous vraiment supprimer ce véhicule ? Cette action est
        irréversible.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          borderTop: "1px solid #eee",
          paddingTop: "20px",
        }}
      >
        <button
          onClick={() => setDeleteVehicule(false)}
          style={{
            padding: "10px 20px",
            marginRight: "15px",
            backgroundColor: "transparent",
            color: "#666",
            border: "1px solid #ddd",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            transition: "all 0.2s",
            ":hover": {
              backgroundColor: "#f5f5f5",
            },
          }}
        >
          Annuler
        </button>
        <button
          onClick={handleDelete}
          style={{
            padding: "10px 20px",
            backgroundColor: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            transition: "background-color 0.2s",
            ":hover": {
              backgroundColor: "#b71c1c",
            },
          }}
        >
          Oui, supprimer
        </button>
      </div>
    </div>
  );
}
