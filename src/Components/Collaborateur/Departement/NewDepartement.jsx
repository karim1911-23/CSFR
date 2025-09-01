import React from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { departementSchema } from "../../../utils/ValidationInputSchema";
import { DepartementService } from "../../../Services/Collaborateur/DepartementService";
import { useToast } from "../../../Contexts/ToastContext";

export default function NewDepartement() {
  const { setopenNewDepartement, clicked, setclicked } = useCollaborateur();
  const { showHideToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(departementSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    console.log("SUBMIT FONCTIONNE ✅", data);
    try {
      await DepartementService.create(data);
      setopenNewDepartement(false);
      reset();
      showHideToast("Activité ajoutée avec succès !");

      setclicked(clicked + 1);
    } catch (error) {
      console.error("ERREUR APPEL API ❌", error);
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
        <p style={{ fontSize: "20px" }}>Nouveau Departement</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenNewDepartement(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <form
          onSubmit={handleSubmit(onSubmit, (invalidData) => {
            console.log("Validation échouée:", invalidData);
          })}
        >
          <input
            style={{
              ...inputStyle,
              border: errors.departement ? "1px solid red" : inputStyle.border,
            }}
            placeholder="Categorie"
            {...register("departement")}
          />
          {errors.departement && (
            <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {errors.departement.message}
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
