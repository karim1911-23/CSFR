import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { LieuArretService } from "../../../Services/Vehicule/LieuArretService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditLieuArret() {
  const { setopenEditLieuArret, idEditLieuArret, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [lieuArretValue, setLieuArretValue] = useState("");

  useEffect(() => {
    const fetchLieuArret = async () => {
      try {
        const res = await LieuArretService.getById(idEditLieuArret);
        setLieuArretValue(res.lieuArret);
      } catch (error) {
        console.error("Erreur lors du chargement du lieu d'arrêt :", error);
      }
    };

    if (idEditLieuArret) {
      fetchLieuArret();
    }
  }, [idEditLieuArret]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditLieuArret,
        lieuArret: lieuArretValue,
      };
      await LieuArretService.update(data);
      setopenEditLieuArret(false);
      showHideToast("Lieu d'arrêt modifié avec succès !");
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
        <p style={{ fontSize: "20px" }}>Modifier Lieu d'Arrêt</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditLieuArret(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Lieu d'Arrêt"
          value={lieuArretValue}
          onChange={(e) => setLieuArretValue(e.target.value)}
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