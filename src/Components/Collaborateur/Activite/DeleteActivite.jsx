import React from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
export default function DeleteActivite() {
  const { setopenDeleteActivite } = useCollaborateur();
  return (
    <div
      style={{
        width: "400px",
        height: "210px",
        padding: "10px",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: "white",
        borderRadius: "5px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "95%",
          margin: "auto",
        }}
      >
        <p style={{ fontSize: "20px" }}> Confirmer la suppression</p>
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "20px" }}>
        Êtes-vous sûr de vouloir supprimer cette Activite{" "}
        <strong>superviseur</strong> ?
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
          }}
        >
          <button
            style={{
              width: "45%",
              textAlign: "center",
              height: "40px",
              marginTop: "10px",
              backgroundColor: "#585858",
              border:0,
              outline:"none",
              borderRadius: "5px",
              color: "white",
              boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
            }}
            onClick={() => setopenDeleteActivite(false)}
          >
            Annuler
          </button>
          <button
            style={{
              width: "45%",
              textAlign: "center",
              height: "40px",
              marginTop: "10px",
              backgroundColor: "#c61111",
              borderRadius: "5px",
              color: "white",
              boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
            }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
