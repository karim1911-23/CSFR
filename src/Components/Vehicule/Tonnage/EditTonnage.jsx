import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { TonnageService } from "../../../Services/Vehicule/TonnageService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditTonnage() {
  const { setopenEditTonnage, idEditTonnage, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [tonnageValue, setTonnageValue] = useState("");

  useEffect(() => {
    const fetchTonnage = async () => {
      try {
        const res = await TonnageService.getById(idEditTonnage);
        setTonnageValue(res.tonnage);
      } catch (error) {
        console.error("Erreur lors du chargement du tonnage :", error);
      }
    };

    if (idEditTonnage) {
      fetchTonnage();
    }
  }, [idEditTonnage]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditTonnage,
        tonnage: tonnageValue,
      };
      await TonnageService.update(data);
      setopenEditTonnage(false);
      showHideToast("Tonnage modifié avec succès !");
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
        <p style={{ fontSize: "20px" }}>Modifier Tonnage</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditTonnage(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Tonnage"
          value={tonnageValue}
          onChange={(e) => setTonnageValue(e.target.value)}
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