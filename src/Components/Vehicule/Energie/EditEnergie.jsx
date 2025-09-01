import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { EnergieService } from "../../../Services/Vehicule/EnergieService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditEnergie() {
  const { setopenEditEnergie, idEditEnergie, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [energieValue, setEnergieValue] = useState("");

  useEffect(() => {
    const fetchEnergie = async () => {
      try {
        const res = await EnergieService.getById(idEditEnergie);
        setEnergieValue(res.energie);
      } catch (error) {
        console.error("Erreur lors du chargement de l'énergie :", error);
      }
    };

    if (idEditEnergie) {
      fetchEnergie();
    }
  }, [idEditEnergie]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditEnergie,
        energie: energieValue,
      };
      await EnergieService.update(data);
      setopenEditEnergie(false);
      showHideToast("Énergie modifiée avec succès !");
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
        <p style={{ fontSize: "20px" }}>Modifier Énergie</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditEnergie(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Énergie"
          value={energieValue}
          onChange={(e) => setEnergieValue(e.target.value)}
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