import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { RemorqueService } from "../../Services/RemorqueService";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import { useToast } from "../../Contexts/ToastContext";

export default function DeleteRemorque() {
  const {
    deleteRemorqueId,
    setDeleteRemorque,
    clickedRemorque,
    setclickedRemorque,
  } = useRemorque();
  const { showHideToast } = useToast();
  const handleDelete = async () => {
    try {
      await RemorqueService.delete(deleteRemorqueId);
      setDeleteRemorque(false);
      setclickedRemorque(clickedRemorque+1)
      showHideToast("Remorque supprimer avec succes")
      // Tu peux ajouter ici un toast ou un rafraîchissement si besoin
    } catch (error) {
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
        zIndex: 9999,
      }}
    >
      <IconButton
        onClick={() => setDeleteRemorque(false)}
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
        Voulez-vous vraiment supprimer cette remorque ? Cette action est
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
          onClick={() => setDeleteRemorque(false)}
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
          }}
        >
          Oui, supprimer
        </button>
      </div>
    </div>
  );
}
