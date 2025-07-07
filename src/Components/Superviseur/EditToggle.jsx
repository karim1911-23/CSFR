import React from "react";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { inputStyle } from "../../utils/Styles";
export default function EditToggle() {
  const { seteditSuperviseur, editSuperviseur } = useSuperviseur();

  return (
    <div>
      <div
        className="w-full "
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <div className="mt-1" style={{ width: "40%" }}>
          <p className="mb-2">Nom</p>
          <input style={inputStyle} type="text" required />
        </div>
        <div className="mt-5" style={{ width: "40%" }}>
          <p className="mb-2">Prenom</p>

          <input style={inputStyle} type="text" required />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <div style={{ width: "40%" }}>
          <p className="mb-2">Email</p>
          <input style={inputStyle} type="text" required />
        </div>
        <div style={{ width: "40%" }}>
          <p className="mb-2">Telephone</p>

          <input style={inputStyle} type="text" required />
        </div>{" "}
      </div>
      {/* */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <div style={{ width: "40%" }}>
          <p className="mb-2">Client</p>
          <input style={inputStyle} type="text" required />
        </div>
        <div style={{ width: "40%" }}>
          <p className="mb-2">Vehicule</p>

          <input style={inputStyle} type="text" required />
        </div>{" "}
      </div>
      <div
        style={{
          width: "100%",
          marginTop: "10px",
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
