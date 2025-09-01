import React, { useEffect, useState } from "react";
import SaveIcon from "@mui/icons-material/Save";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { LoginService } from "../../Services/LoginService";
import CircularProgress from "@mui/material/CircularProgress";
import { useToast } from "../../Contexts/ToastContext";

export default function EditPwd() {
  const { seteditSuperviseur, editSuperviseurId } = useSuperviseur();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
const { setClicked, clicked } = useSuperviseur();
  const { showHideToast } = useToast();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await LoginService.getUserById(editSuperviseurId);
        if (res.statusCode === 200 && res.ourUsers) {
          setEmail(res.ourUsers.email);
        }
      } catch (error) {
        console.error(
          "Erreur lors de la récupération de l'utilisateur:",
          error
        );
      }
    };

    if (editSuperviseurId) {
      fetchUser();
    }
  }, [editSuperviseurId]);

  const handleSave = async () => {
    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      const payload = { password, email };
      await LoginService.update(editSuperviseurId, payload);
      seteditSuperviseur(false);
      showHideToast("Mot de passe mis à jour avec succès");
      setClicked(clicked + 1); // Incrémente le compteur pour rafraîchir la
    } catch (error) {
      console.error("Error updating user:", error);
      showHideToast("Erreur lors de la mise à jour", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px 0" }}>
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
            Email
          </label>
          <input
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "14px",
              backgroundColor: "#f9f9f9",
            }}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ position: "relative" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#555",
              fontWeight: "500",
            }}
          >
            Mot de passe
          </label>
          <input
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "14px",
              backgroundColor: "#f9f9f9",
            }}
            type={showPwd ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            onClick={() => setShowPwd(!showPwd)}
            style={{
              position: "absolute",
              right: "10px",
              top: "35px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#666",
            }}
          >
            {showPwd ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </button>
        </div>

        <div style={{ position: "relative" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#555",
              fontWeight: "500",
            }}
          >
            Confirmer mot de passe
          </label>
          <input
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "14px",
              backgroundColor: "#f9f9f9",
            }}
            type={showConfirmPwd ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            style={{
              position: "absolute",
              right: "10px",
              top: "35px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#666",
            }}
          >
            {showConfirmPwd ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </button>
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
          onClick={() => seteditSuperviseur(false)}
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
          type="button"
          onClick={handleSave}
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0271e0",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={20} color="inherit" />
              En cours...
            </>
          ) : (
            <>
              <SaveIcon style={{ fontSize: "20px" }} />
              Sauvegarder
            </>
          )}
        </button>
      </div>
    </div>
  );
}
