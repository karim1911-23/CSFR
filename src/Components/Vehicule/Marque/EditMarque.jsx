import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { MarqueService } from "../../../Services/Vehicule/MarqueService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditMarque() {
  const { setopenEditMarque, idEditMarque, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [marqueValue, setMarqueValue] = useState("");

  useEffect(() => {
    const fetchMarque = async () => {
      try {
        const res = await MarqueService.getById(idEditMarque);
        setMarqueValue(res.marque);
      } catch (error) {
        console.error("Erreur lors du chargement de la marque :", error);
      }
    };

    if (idEditMarque) {
      fetchMarque();
    }
  }, [idEditMarque]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditMarque,
        marque: marqueValue,
      };
      await MarqueService.update(data);
      setopenEditMarque(false);
      showHideToast("Marque modifiée avec succès !");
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
        <p style={{ fontSize: "20px" }}>Modifier Marque</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditMarque(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Marque"
          value={marqueValue}
          onChange={(e) => setMarqueValue(e.target.value)}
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