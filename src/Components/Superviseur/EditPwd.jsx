import React, { useState } from "react";
import { inputStyle } from "../../utils/Styles";
import SaveIcon from "@mui/icons-material/Save";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Password } from "@mui/icons-material";
export default function EditPwd() {
  const [showPwd, setShowPwd] = useState(true);
  const [showConfirmPwd, setShowConfirmPwd] = useState(true);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          flexDirection: "column",
          marginTop: "30px",
        }}
      >
        <div style={{ width: "60%", position: "relative" }}>
          <p className="mb-2">Mot de passe</p>
          <input style={inputStyle} type={showPwd?"text":"password"} required />
          <VisibilityIcon
            onClick={() => setShowPwd(!showPwd)}
            style={{
              display: showPwd ? "block" : "none",
              cursor: "pointer",
              position: "absolute",
              top: 40,
              right: 20,
            }}
          />
          <VisibilityOffIcon
            onClick={() => setShowPwd(!showPwd)}
            style={{
              position: "absolute",
              right: 20,
              top: 40,
              display: !showPwd ? "block" : "none",
              cursor: "pointer",
            }}
          />
        </div>
        <div style={{ width: "60%", position: "relative" }}>
          <p className="mb-2">Confirmer mot de passe</p>

          <input style={inputStyle} type={showConfirmPwd?"text":"password"} required />
          <VisibilityIcon
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            style={{
              display: showConfirmPwd ? "block" : "none",
              cursor: "pointer",
              position: "absolute",
              top: 40,
              right: 20,
            }}
          />
          <VisibilityOffIcon
            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
            style={{
              position: "absolute",
              right: 20,
              top: 40,
              display: !showConfirmPwd ? "block" : "none",
              cursor: "pointer",
            }}
          />
        </div>{" "}
      </div>
      <div
        style={{
          width: "100%",
          marginTop: "105px",
          display: "flex",
          justifyContent: "end",
        }}
      >
        <button
          style={{
            background: "linear-gradient(to right, #105a5d,#6faeb1)",
            width: "160px",
            height: "40px",
            borderRadius: "5px",
            color: "white",
            display: "flex",
            justifyContent: "center",
            marginRight: "40px",
            boxShadow: "10px 17px 23px rgba(0, 0, 0, 0.2)",
          }}
        >
          <SaveIcon
            style={{
              margin: "10px 8px 0px 10px",
              fontSize: "20px",
              fontWeight: 400,
            }}
          />
          <p
            style={{
              margin: "6px 10px 0px 0px",
              fontSize: "17px",
              fontWeight: 400,
            }}
          >
            Sauvegarder
          </p>
        </button>
      </div>
    </div>
  );
}
