import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { modeleSchema } from "../../../utils/ValidationInputSchema";
import { ModeleService } from "../../../Services/Vehicule/ModeleService";
import { MarqueService } from "../../../Services/Vehicule/MarqueService";
import { useToast } from "../../../Contexts/ToastContext";

export default function NewModele() {
  const { setopenNewModele, clicked, setclicked } = useVehicule();
  const { showHideToast } = useToast();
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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(modeleSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      await ModeleService.create(data);
      setopenNewModele(false);
      reset();
      showHideToast("Modèle ajouté avec succès !");
      setclicked(clicked + 1);
    } catch (error) {
      console.error("ERREUR APPEL API ❌", error);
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
        <p style={{ fontSize: "20px" }}>Nouveau Modèle</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenNewModele(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <form
          onSubmit={handleSubmit(onSubmit, (invalidData) => {
            console.log("Validation échouée:", invalidData);
          })}
        >
          <select
            style={{
              ...inputStyle,
              border: errors.marqueId ? "1px solid red" : inputStyle.border,
              marginBottom: "10px",
            }}
            {...register("marqueId")}
          >
            <option value="">Sélectionner une marque</option>
            {marques.map((marque) => (
              <option key={marque.id} value={marque.id}>
                {marque.marque}
              </option>
            ))}
          </select>
          {errors.marqueId && (
            <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {errors.marqueId.message}
            </p>
          )}

          <input
            style={{
              ...inputStyle,
              border: errors.modele ? "1px solid red" : inputStyle.border,
            }}
            placeholder="Modèle"
            {...register("modele")}
          />
          {errors.modele && (
            <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {errors.modele.message}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              height: "40px",
              marginTop: "10px",
              backgroundColor: "#0f344c",
              borderRadius: "5px",
              color: "white",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
            }}
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}