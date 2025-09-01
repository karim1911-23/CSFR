import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { ProprieteCarteGriseService } from "../../../Services/Vehicule/ProprieteCarteGriseService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditProprieteCarteGrise() {
  const {
    setopenEditProprieteCarteGrise,
    idEditProprieteCarteGrise,
    clicked,
    setclicked,
  } = useVehicule();
  const { showHideToast } = useToast();
  const [proprieteCarteGriseValue, setProprieteCarteGriseValue] = useState("");

  useEffect(() => {
    const fetchProprieteCarteGrise = async () => {
      try {
        const res = await ProprieteCarteGriseService.getById(
          idEditProprieteCarteGrise
        );
        setProprieteCarteGriseValue(res.proprieteCarteGrise);
      } catch (error) {
        console.error(
          "Erreur lors du chargement de la propriété de carte grise :",
          error
        );
      }
    };

    if (idEditProprieteCarteGrise) {
      fetchProprieteCarteGrise();
    }
  }, [idEditProprieteCarteGrise]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditProprieteCarteGrise,
        proprieteCarteGrise: proprieteCarteGriseValue,
      };
      await ProprieteCarteGriseService.update(data);
      setopenEditProprieteCarteGrise(false);
      showHideToast("Propriété de carte grise modifiée avec succès !");
      setclicked(clicked + 1);
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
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
          justifyContent: "space-between",
          alignItems: "center",
          width: "95%",
          margin: "auto",
        }}
      >
        <p style={{ fontSize: "20px" }}>Modifier Propriété Carte Grise</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditProprieteCarteGrise(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Propriété Carte Grise"
          value={proprieteCarteGriseValue}
          onChange={(e) => setProprieteCarteGriseValue(e.target.value)}
        />
        <button
          onClick={handleUpdate}
          style={{
            width: "100%",
            textAlign: "center",
            height: "40px",
            marginTop: "10px",
            backgroundColor: "#0f344c",
            borderRadius: "5px",
            color: "white",
            boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
          }}
        >
          Enregistrer
        </button>
      </div>
    </div>
  );
}