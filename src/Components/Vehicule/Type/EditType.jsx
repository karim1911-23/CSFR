import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { TypeService } from "../../../Services/Vehicule/TypeService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditType() {
  const { setopenEditType, idEditType, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [typeValue, setTypeValue] = useState("");

  useEffect(() => {
    const fetchType = async () => {
      try {
        const res = await TypeService.getById(idEditType);
        setTypeValue(res.type);
      } catch (error) {
        console.error("Erreur lors du chargement du type :", error);
      }
    };

    if (idEditType) {
      fetchType();
    }
  }, [idEditType]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditType,
        type: typeValue,
      };
      await TypeService.update(data);
      setopenEditType(false);
      showHideToast("Type modifié avec succès !");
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
        <p style={{ fontSize: "20px" }}>Modifier Type</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditType(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Type"
          value={typeValue}
          onChange={(e) => setTypeValue(e.target.value)}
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