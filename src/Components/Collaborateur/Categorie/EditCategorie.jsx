import React, { useEffect, useState } from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { CategorieService } from "../../../Services/Collaborateur/CategorieService";

export default function EditCategorie() {
  const { setopenEditCategorie, idEditCategorie, clicked, setclicked } =
    useCollaborateur();
  const [categorieValue, setCategorieValue] = useState("");

  useEffect(() => {
    const fetchCategorie = async () => {
      try {
        const res = await CategorieService.getById(idEditCategorie);
        setCategorieValue(res.categorie);
      } catch (error) {
        console.error("Erreur lors du chargement de la catégorie :", error);
      }
    };

    if (idEditCategorie) {
      fetchCategorie();
    }
  }, [idEditCategorie]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditCategorie,
        categorie: categorieValue,
      };
      await CategorieService.update(data);
      setopenEditCategorie(false);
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
        <p style={{ fontSize: "20px" }}>Modifier Categorie</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditCategorie(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Categorie"
          value={categorieValue}
          onChange={(e) => setCategorieValue(e.target.value)}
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
