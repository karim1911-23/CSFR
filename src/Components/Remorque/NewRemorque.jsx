import React, { useState } from "react";
import { RemorqueService } from "../../Services/RemorqueService";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { useToast } from "../../Contexts/ToastContext";

export default function NewRemorque() {
  const { setOpenAdd, clickedRemorque, setclickedRemorque } = useRemorque();
  const { showHideToast } = useToast();

  const [formData, setFormData] = useState({
    matricule: "",
    marque: "",
    genre: "",
    tonnage: "",
    propriete: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await RemorqueService.create(formData);
      setclickedRemorque(clickedRemorque + 2);
      showHideToast("Remorque ajouter avec succes");
      setOpenAdd(false);
    } catch (error) {
      showHideToast("Erreur lors de l'ajout", "error");
    }
  };

  return (
    <div
      className="scroll-container"
      style={{
        width: "600px",
        maxHeight: "90vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#333",
            fontSize: "1.5rem",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <LocalShippingIcon style={{ color: "#0271e0", fontSize: "32px" }} />
          Ajouter Remorque
        </h2>
        <button
          onClick={() => setOpenAdd(false)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#666",
            fontSize: "24px",
          }}
        >
          <CloseIcon />
        </button>
      </div>

      <div
        style={{ borderBottom: "1px solid #eee", marginBottom: "25px" }}
      ></div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#555",
                fontWeight: "500",
              }}
            >
              Matricule
            </label>
            <input
              name="matricule"
              placeholder="Matricule"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#555",
                fontWeight: "500",
              }}
            >
              Marque
            </label>
            <select
              name="marque"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
                height: "40px",
              }}
              required
            >
              <option value="">Choisir Marque</option>
              <option value="BM">BM</option>
              <option value="FRAPA">FRAPA</option>
              <option value="KRONE">KRONE</option>
              <option value="KASSBOHRER">KASSBOHRER</option>
              <option value="LECITRAILER">LECITRAILER</option>
              <option value="SCHMITZ_CARGOBULL">SCHMITZ CARGOBULL</option>
              <option value="INDE">INDE</option>
            </select>
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#555",
                fontWeight: "500",
              }}
            >
              Genre
            </label>
            <select
              name="genre"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
                height: "40px",
              }}
              required
            >
              <option value="">Choisir Genre</option>
              <option value="PLATEAU_BACHE">S/R plateau baché</option>
              <option value="FRIGORIFIQUE">S/R FRIGORIFIQUE</option>
              <option value="FOURGON">S/R FOURGON</option>
              <option value="SEMI_REMORQUE_FOURGON_FRIGORIFIQUE">
                SEMI REMORQUE FOURGON FRIGORIFIQUE
              </option>
            </select>
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#555",
                fontWeight: "500",
              }}
            >
              Tonnage
            </label>
            <select
              name="tonnage"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
                height: "40px",
              }}
              required
            >
              <option value="">Choisir Tonnage</option>
              <option value="T_32">32T</option>
            </select>
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#555",
                fontWeight: "500",
              }}
            >
              Propriété
            </label>
            <select
              name="propriete"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
                height: "40px",
              }}
              required
            >
              <option value="">Choisir Propriété</option>
              <option value="COMPTOIR_SERVICE">COMPTOIR SERVICE</option>
            </select>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            marginTop: "30px",
          }}
        >
          <button
            type="button"
            onClick={() => setOpenAdd(false)}
            style={{
              padding: "10px 20px",
              marginRight: "15px",
              backgroundColor: "transparent",
              color: "#666",
              border: "1px solid #ddd",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#0271e0",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            <SaveIcon style={{ marginRight: "8px", verticalAlign: "middle" }} />
            Ajouter
          </button>
        </div>
      </form>
    </div>
  );
}
