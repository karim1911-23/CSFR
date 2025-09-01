import React, { useEffect, useState } from "react";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { EnergieService } from "../../Services/Vehicule/EnergieService";
import { LieuArretService } from "../../Services/Vehicule/LieuArretService";
import { MarqueService } from "../../Services/Vehicule/MarqueService";
import { ModeleService } from "../../Services/Vehicule/ModeleService";
import { ProprieteCarteGriseService } from "../../Services/Vehicule/ProprieteCarteGriseService";
import { TonnageService } from "../../Services/Vehicule/TonnageService";
import { TypeService } from "../../Services/Vehicule/TypeService";
import { RemorqueService } from "../../Services/RemorqueService";
import { ClientService } from "../../Services/ClientService";
import { VehiculeService } from "../../Services/VehiculeService";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import CircularProgress from "@mui/material/CircularProgress";
import { useToast } from "../../Contexts/ToastContext";

export default function EditVehicule() {
  const {
    setEditVehicule,
    editvehiculeId,
    clickedvehicule,
    setclickedVehicule,
  } = useVehiculePage();
  const { showHideToast } = useToast();

  const [formData, setFormData] = useState({});
  const [listes, setListes] = useState({
    energies: [],
    lieux: [],
    marques: [],
    modeles: [],
    proprieteCGs: [],
    tonnages: [],
    types: [],
    remorques: [],
    clients: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [
          data,
          energies,
          lieux,
          marques,
          modeles,
          proprieteCGs,
          tonnages,
          types,
          remorques,
          clients,
        ] = await Promise.all([
          VehiculeService.getById(editvehiculeId),
          EnergieService.getAll(),
          LieuArretService.getAll(),
          MarqueService.getAll(),
          ModeleService.getAll(),
          ProprieteCarteGriseService.getAll(),
          TonnageService.getAll(),
          TypeService.getAll(),
          RemorqueService.getAll(),
          ClientService.getAll(),
        ]);

        setFormData(data);
        setListes({
          energies,
          lieux,
          marques,
          modeles,
          proprieteCGs,
          tonnages,
          types,
          remorques,
          clients,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [editvehiculeId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleObjectChange = (name, value) => {
    setFormData({ ...formData, [name]: { id: value } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await VehiculeService.update({ ...formData, id: editvehiculeId });
      setEditVehicule(false);
      setclickedVehicule(clickedvehicule + 1);
      showHideToast("Vehicule modifier avec succes");
    } catch (error) {
      showHideToast("Erreur lors de modification ", "error");
    }
  };

 const renderSelectField = (label, name, data, displayField = "nom") => (
   <div style={{ marginBottom: "20px" }}>
     <label
       style={{
         display: "block",
         marginBottom: "8px",
         fontSize: "14px",
         color: "#555",
         fontWeight: "500",
       }}
     >
       {label}
     </label>
     <select
       name={name}
       value={formData[name]?.id || ""}
       onChange={(e) => handleObjectChange(name, e.target.value)}
       disabled={loading}
       style={{
         width: "100%",
         padding: "10px 12px",
         borderRadius: "8px",
         border: "1px solid #ddd",
         fontSize: "14px",
         backgroundColor: "#f9f9f9",
         height: "40px",
       }}
     >
       <option value="">Sélectionner...</option>
       {loading ? (
         <option value="">Chargement...</option>
       ) : (
         data.map((item) => (
           <option key={item.id} value={item.id}>
             {item[displayField] ||
               item.nom ||
               item.libelle ||
               item.valeur ||
               item.designation ||
               `ID: ${item.id}`}
           </option>
         ))
       )}
     </select>
   </div>
 );

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "200px",
        }}
      >
        <CircularProgress />
      </div>
    );
  }

  return (
    <div
      className="scroll-container"
      style={{
        width: "900px",
        maxHeight: "90vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
        overflowY: "auto",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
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
          <DirectionsCarIcon style={{ color: "#0271e0", fontSize: "32px" }} />
          Modifier Véhicule
        </h2>
        <button
          onClick={() => setEditVehicule(false)}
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
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {/* Colonne gauche */}
          <div style={{ flex: "1", minWidth: "400px" }}>
            <h3
              style={{
                marginBottom: "15px",
                color: "#444",
                fontSize: "1.1rem",
                fontWeight: "500",
              }}
            >
              Informations générales
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Mat AX
              </label>
              <input
                name="matAX"
                value={formData.matAX || ""}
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

            <div style={{ marginBottom: "20px" }}>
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
                value={formData.matricule || ""}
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

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                WW
              </label>
              <input
                name="ww"
                value={formData.ww || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Numéro Châssis
              </label>
              <input
                name="numeroChasse"
                value={formData.numeroChasse || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Date de mise en circulation
              </label>
              <input
                name="dmc"
                type="date"
                value={formData.dmc || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  backgroundColor: "#f9f9f9",
                }}
              />
            </div>
<div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#555",
                  fontWeight: "500",
                }}
              >
                Type Véhicule
              </label>
              <select
                name="typeVehicule"
                value={formData.typeVehicule || ""}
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
              >
                <option value="">Sélectionner...</option>
                <option value="TRUCK">TRUCK</option>
                <option value="CAR">CAR</option>
                <option value="FOURGON">FOURGON</option>
                <option value="TRACTEUR">TRACTEUR</option>
              </select>
            </div> 

        
          </div>

          {/* Colonne droite */}
          <div style={{ flex: "1", minWidth: "400px" }}>
            <h3
              style={{
                marginBottom: "15px",
                color: "#444",
                fontSize: "1.1rem",
                fontWeight: "500",
              }}
            >
              Caractéristiques techniques
            </h3>

            {renderSelectField("Energie", "energie", listes.energies, "energie")}
            {renderSelectField("Marque", "marque", listes.marques, "marque")}
            {renderSelectField("Tonnage", "tonnage", listes.tonnages, "tonnage")}
            {renderSelectField("Modèle", "modele", listes.modeles, "modele")}
            {renderSelectField(
              "Propriété Carte Grise",
              "proprieteCarteGrise",
              listes.proprieteCGs,
              "proprieteCarteGrise"
            )}
            {renderSelectField("Type", "type", listes.types, "type")}
          </div>
          {formData.typeVehicule === "TRACTEUR" &&
            renderSelectField("Remorque", "remorque", listes.remorques, "matricule")}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            marginTop: "20px",
          }}
        >
          <button
            type="button"
            onClick={() => setEditVehicule(false)}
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
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
