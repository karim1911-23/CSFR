import React from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import { useForm } from "react-hook-form";
import { ActiviteService } from "../../../Services/Collaborateur/ActiviteService";
import { signUpSchema } from "../../../utils/ValidationInputSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useToast } from "../../../Contexts/ToastContext";
// import { toast } from "react-toastify"; // si tu utilises react-toastify

export default function NewActivite() {
  const { setopenNewActivite, clicked, setclicked } = useCollaborateur();
  const { showHideToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    console.log("SUBMIT FONCTIONNE ✅", data);
    try {
      await ActiviteService.create(data);
      setopenNewActivite(false);
      setclicked(clicked + 1);
      showHideToast("Activité ajoutée avec succès !");

      reset();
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
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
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
        <p style={{ fontSize: "20px", fontWeight: "bold" }}>
          Nouvelle Activité
        </p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenNewActivite(false)}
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
              border: errors.activite ? "1px solid red" : inputStyle.border,
            }}
            placeholder="Activité"
            {...register("activite")}
          />
          {errors.activite && (
            <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {errors.activite.message}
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
