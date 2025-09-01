import { Avatar, Modal } from "@mui/material";
import React, { useState } from "react";
import { styleInputProfile } from "../../utils/Styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CodeVerificationModal from "./CodeVerificationModal";
import { extract } from "../../utils/extractName";
import { useToast } from "../../Contexts/ToastContext";

export default function Profile() {
  const [showPwd, setShowPwd] = useState(true);
  const [showConfirmPwd, setShowConfirmPwd] = useState(true);
  const [openModalCode, setopenModalCode] = useState(false);
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [email, setemail] = useState(sessionStorage.getItem("email"));

  const { nom, prenom, initialNom, initialPrenom } = extract(
    sessionStorage.getItem("username")
  );
  const [form, setForm] = useState({ nom: nom, prenom: prenom });
  const { showHideToast } = useToast();

  async function valider() {
    if (pwd && pwd !== confirmPwd) {
      showHideToast("Les mots de passe ne correspondent pas", "error");
      return;
    }
    setopenModalCode(true);
  }

  return (
    <div style={{ width: "100%", height: "440px", display: "flex" }}>
      {/* ✅ Modal avec CodeVerification */}
      <Modal open={openModalCode} onClose={() => setopenModalCode(false)}>
        <div>
          <CodeVerificationModal
            form={form}
            pwd={pwd}
            confirmPwd={confirmPwd}
            email={email}
            setopenModalCode={setopenModalCode}
          />
        </div>
      </Modal>

      {/* ✅ Partie Avatar */}
      <div
        style={{
          width: "30%",
          height: "440px",
          display: "flex",
          justifyContent: "center",
          backgroundColor: "#414652",
          alignItems: "center",
          border: "1px solid #7d8787",
        }}
      >
        <Avatar
          sx={{
            bgcolor: "#414652",
            width: "180px",
            height: "180px",
            fontSize: "38px",
            border: "3px solid white",
          }}
        >
          {initialNom + initialPrenom}
        </Avatar>
      </div>

      {/* ✅ Partie Formulaire */}
      <div style={{ width: "70%", height: "360px", position: "relative" }}>
        <input
          style={styleInputProfile}
          placeholder="Nom"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
        />
        <input
          style={styleInputProfile}
          placeholder="Prenom"
          value={form.prenom}
          onChange={(e) => setForm({ ...form, prenom: e.target.value })}
        />
        <input
          style={styleInputProfile}
          placeholder="Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />

        {/* Mot de passe */}
        <input
          style={styleInputProfile}
          placeholder="Mot de passe"
          type={showPwd ? "text" : "password"}
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />
        {showPwd ? (
          <VisibilityIcon
            onClick={() => setShowPwd(!showPwd)}
            style={{
              cursor: "pointer",
              position: "absolute",
              top: 260,
              right: 40,
            }}
          />
        ) : (
          <VisibilityOffIcon
            onClick={() => setShowPwd(!showPwd)}
            style={{
              cursor: "pointer",
              position: "absolute",
              top: 260,
              right: 40,
            }}
          />
        )}

        {/* Confirmation Mot de passe */}
        <input
          style={styleInputProfile}
          placeholder="Confirmer Mot de passe"
          type={showConfirmPwd ? "text" : "password"}
          value={confirmPwd}
          onChange={(e) => setConfirmPwd(e.target.value)}
        />
        {showConfirmPwd ? (
          <VisibilityIcon
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            style={{
              cursor: "pointer",
              position: "absolute",
              top: 330,
              right: 40,
            }}
          />
        ) : (
          <VisibilityOffIcon
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            style={{
              cursor: "pointer",
              position: "absolute",
              top: 330,
              right: 40,
            }}
          />
        )}

        {/* Bouton */}
        <button
          style={{
            width: "90%",
            marginLeft: "22px",
            height: "43px",
            textAlign: "center",
            backgroundColor: "#414652",
            color: "white",
            marginTop: "20px",
            borderRadius: "3px",
            border: 0,
          }}
          onClick={valider}
        >
          Confirmer
        </button>
      </div>
    </div>
  );
}
