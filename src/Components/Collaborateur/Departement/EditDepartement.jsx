import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import { DepartementService } from "../../../Services/Collaborateur/DepartementService";

export default function EditDepartement() {
  const { setopenEditDepartement, idEditDepartement, clicked, setclicked } =
    useCollaborateur();
  const [departementValue, setDepartementValue] = useState("");

  useEffect(() => {
    const fetchDepartement = async () => {
      try {
        const res = await DepartementService.getById(idEditDepartement);
        setDepartementValue(res.departement);
      } catch (error) {
        console.error("Erreur lors du chargement du département :", error);
      }
    };

    if (idEditDepartement) {
      fetchDepartement();
    }
  }, [idEditDepartement]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditDepartement,
        departement: departementValue,
      };
      await DepartementService.update(data);
      setopenEditDepartement(false);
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
        <p style={{ fontSize: "20px" }}>Modifier Departement</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditDepartement(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Departement"
          value={departementValue}
          onChange={(e) => setDepartementValue(e.target.value)}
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
