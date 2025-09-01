import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { ProprieteCarteGriseService } from "../../../Services/Vehicule/ProprieteCarteGriseService";
import { useToast } from "../../../Contexts/ToastContext";

export default function DeleteProprieteCarteGrise() {
  const {
    setopenDeleteProprieteCarteGrise,
    idDeleteProprieteCarteGrise,
    clicked,
    setclicked,
  } = useVehicule();
  const { showHideToast } = useToast();

  const handleDelete = async () => {
    try {
      await ProprieteCarteGriseService.delete(idDeleteProprieteCarteGrise);
      setopenDeleteProprieteCarteGrise(false);
      showHideToast("Propriété de carte grise supprimée avec succès !");
      setclicked(clicked + 1);
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return (
    <div
      style={{
        width: "430px",
        height: "240px",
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
          justifyContent: "center",
          alignItems: "center",
          width: "95%",
          margin: "auto",
          marginTop: "20px",
        }}
      >
        <p style={{ fontSize: "20px", textAlign: "center" }}>
          Êtes-vous sûr de vouloir supprimer cette propriété de carte grise ?
        </p>
      </div>
      <div
        style={{
          width: "95%",
          margin: "auto",
          marginTop: "40px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={() => setopenDeleteProprieteCarteGrise(false)}
          style={{
            width: "48%",
            height: "40px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Annuler
        </button>
        <button
          onClick={handleDelete}
          style={{
            width: "48%",
            height: "40px",
            backgroundColor: "#FF0000",
            borderRadius: "5px",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}