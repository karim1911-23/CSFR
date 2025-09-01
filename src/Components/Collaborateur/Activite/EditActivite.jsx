import React, { useEffect, useState } from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { ActiviteService } from "../../../Services/Collaborateur/ActiviteService";

export default function EditActivite() {
  const { setopenEditActivite, idEditActivite, clicked, setclicked } =
    useCollaborateur();
  const [activiteValue, setActiviteValue] = useState("");

  // Charger les données de l'activité à modifier
  useEffect(() => {
    const fetchActivite = async () => {
      try {
        const res = await ActiviteService.getById(idEditActivite);
        console.log(res);
        
        setActiviteValue(res.activite); // Assure-toi que `activite` est bien la bonne propriété
      } catch (error) {
        console.error("Erreur lors du chargement de l'activité :", error);
      }
    };

    if (idEditActivite) {
      fetchActivite();
    }
  }, [idEditActivite]);

  // Soumission de la mise à jour
  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditActivite,
        activite: activiteValue,
      };
      await ActiviteService.update(data);
      setopenEditActivite(false);
      setclicked(clicked+1)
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
        <p style={{ fontSize: "20px" }}>Modifier Activité</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditActivite(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Activité"
          value={activiteValue}
          onChange={(e) => setActiviteValue(e.target.value)}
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
            fontWeight: "bold",
            border: "none",
            boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
            cursor: "pointer",
          }}
        >
          Enregistrer
        </button>
      </div>
    </div>
  );
}
