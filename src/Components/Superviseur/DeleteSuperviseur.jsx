import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { buttonContainerStyle, buttonStyle, style } from "../../utils/Styles";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { SuperviseurService } from "../../Services/SuperviseurService";

export default function DeleteSuperviseur() {
  const { setdeleteSuperviseur, deleteSuperviseurId } = useSuperviseur();

  async function deleteSuper() {
    try {
      await SuperviseurService.delete(deleteSuperviseurId);
      console.log(deleteSuperviseurId);
      console.log("deleted");
      setdeleteSuperviseur(false);
    } catch (error) {
      console.error(error);
    }
  }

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
        Voulez-vous vraiment supprimer ce superviseur ?
        <br />
        Cette action est irréversible.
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
          onClick={() => setdeleteSuperviseur(false)}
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
          }}
        >
          Annuler
        </button>
        <button
          onClick={deleteSuper}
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
          }}
        >
          Oui, supprimer
        </button>
      </div>
    </div>
  );
}
