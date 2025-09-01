import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { ModeleService } from "../../../Services/Vehicule/ModeleService";
import { MarqueService } from "../../../Services/Vehicule/MarqueService";
import { useToast } from "../../../Contexts/ToastContext";

export default function EditModele() {
  const { setopenEditModele, idEditModele, clicked, setclicked } =
    useVehicule();
  const { showHideToast } = useToast();
  const [modeleValue, setModeleValue] = useState("");
  const [marqueId, setMarqueId] = useState("");
  const [marques, setMarques] = useState([]);

  useEffect(() => {
    const fetchMarques = async () => {
      try {
        const res = await MarqueService.getAll();
        setMarques(res);
      } catch (error) {
        console.error("Erreur lors du chargement des marques :", error);
      }
    };

    fetchMarques();
  }, []);

  useEffect(() => {
    const fetchModele = async () => {
      try {
        const res = await ModeleService.getById(idEditModele);
        setModeleValue(res.modele);
        setMarqueId(res.marqueId);
      } catch (error) {
        console.error("Erreur lors du chargement du modèle :", error);
      }
    };

    if (idEditModele) {
      fetchModele();
    }
  }, [idEditModele]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditModele,
        modele: modeleValue,
        marqueId: marqueId,
      };
      await ModeleService.update(data);
      setopenEditModele(false);
      showHideToast("Modèle modifié avec succès !");
      setclicked(clicked + 1);
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  };

  return (
    <div
      style={{
        width: "430px",
        height: "320px",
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
        <p style={{ fontSize: "20px" }}>Modifier Modèle</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditModele(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <select
          style={{ ...inputStyle, marginBottom: "10px" }}
          value={marqueId}
          onChange={(e) => setMarqueId(e.target.value)}
        >
          <option value="">Sélectionner une marque</option>
          {marques.map((marque) => (
            <option key={marque.id} value={marque.id}>
              {marque.marque}
            </option>
          ))}
        </select>

        <input
          style={inputStyle}
          placeholder="Modèle"
          value={modeleValue}
          onChange={(e) => setModeleValue(e.target.value)}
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