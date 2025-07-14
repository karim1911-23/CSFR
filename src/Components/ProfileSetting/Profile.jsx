import { Avatar, Modal } from "@mui/material";
import { deepOrange, deepPurple } from "@mui/material/colors";
import React, { useEffect, useState } from "react";
import { styleInputProfile } from "../../utils/Styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CodeVerificationModal from "./CodeVerificationModal";
import { extract } from "../../utils/extractName";
export default function Profile() {
  const [showPwd, setShowPwd] = useState(true);
  const [showConfirmPwd, setShowConfirmPwd] = useState(true);
  const [openModalCode, setopenModalCode] = useState(false);
  const [pwd, setPwd] = useState(true);
  const [confirmPwd, setConfirmPwd] = useState(true);
  const { nom, prenom, initialNom, initialPrenom } = extract(
    sessionStorage.getItem("username")
  );
  const [form, setForm] = useState({
    nom: nom,
    prenom: prenom,
    email: "",
  });

  useEffect(() => {
    const fixedEmailDomain = "@gmail.com";
    const newEmail = `${form.nom
      .split(" ")
      .join(".")
      .toLowerCase()}${form.prenom
      .split(" ")
      .join(".")
      .toLowerCase()}${fixedEmailDomain}`;
    setForm({ ...form, email: newEmail });
  }, [form.nom, form.prenom]);



  function valider() {
    
  }

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
        display: "flex",
      }}
    >
      <Modal open={openModalCode} onClose={() => setopenModalCode(false)}>
        <div>
          <CodeVerificationModal setopenModalCode={setopenModalCode} />
        </div>
      </Modal>
      <div
        style={{
          width: "30%",
          height: "430px",
          display: "flex",
          justifyContent: "center",
          backgroundColor: "#397e7f",
          alignItems: "center",
          border: "1px solid #7d8787",
        }}
      >
        <Avatar
          sx={{
            bgcolor: "#489ea0",
            width: "180px",
            height: "180px",
            fontSize: "38px",
            border: "3px solid white",
          }}
        >
          {initialNom + initialPrenom}
        </Avatar>
      </div>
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
          value={form.email}
          disabled
        />
        <input
          style={styleInputProfile}
          placeholder="Mot de passe"
          type={showPwd ? "text" : "password"}
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />
        <VisibilityIcon
          onClick={() => setShowPwd(!showPwd)}
          style={{
            display: showPwd ? "block" : "none",
            cursor: "pointer",
            position: "absolute",
            top: 260,
            right: 40,
          }}
        />
        <VisibilityOffIcon
          onClick={() => setShowPwd(!showPwd)}
          style={{
            position: "absolute",
            right: 40,
            top: 260,
            display: !showPwd ? "block" : "none",
            cursor: "pointer",
          }}
        />
        <input
          style={styleInputProfile}
          placeholder="Confirmer Mot de passe"
          type={showConfirmPwd ? "text" : "password"}
          value={confirmPwd}
          onChange={(e) => setConfirmPwd(e.target.value)}
        />
        <VisibilityIcon
          onClick={() => setShowConfirmPwd(!showConfirmPwd)}
          style={{
            display: showConfirmPwd ? "block" : "none",
            cursor: "pointer",
            position: "absolute",
            top: 330,
            right: 40,
          }}
        />
        <VisibilityOffIcon
          onClick={() => setShowConfirmPwd(!showConfirmPwd)}
          style={{
            position: "absolute",
            right: 40,
            top: 330,
            display: !showConfirmPwd ? "block" : "none",
            cursor: "pointer",
          }}
        />
        <button
          style={{
            width: "90%",
            marginLeft: "22px",
            height: "43px",
            textAlign: "center",
            backgroundColor: "#345e5f",
            color: "white",
            marginTop: "20px",
            borderRadius: "3px",
            border: 0,
          }}
          onClick={() => {
            valider();
            setopenModalCode(!openModalCode);
          }}
        >
          Valider
        </button>
      </div>
    </div>
  );
}
