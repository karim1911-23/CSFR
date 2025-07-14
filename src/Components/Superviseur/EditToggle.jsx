import React, { useState } from "react";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { inputStyle } from "../../utils/Styles";
import Select from "react-select";
import makeAnimated from "react-select/animated";

export default function EditToggle() {
  const { seteditSuperviseur, editSuperviseur } = useSuperviseur();
  const [selectedFilieres, setSelectedFilieres] = useState([]);
  const [fillieres, setFillieres] = useState([]);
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
        <div style={{ width: "40%", marginBottom: "20px" }}>
          <p className="mb-2">Client</p>
          <Select
            value={selectedFilieres}
            onChange={(options) => setSelectedFilieres(options || [])}
            options={fillieres}
            isMulti // si c'est multi-sélection
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "50px", // hauteur minimum
                height: "50px", // hauteur fixe
              }),
              valueContainer: (provided) => ({
                ...provided,
                height: "50px",
              }),
              input: (provided) => ({
                ...provided,
                margin: "0px",
              }),
              indicatorsContainer: (provided) => ({
                ...provided,
                height: "50px",
              }),
            }}
          />{" "}
        </div>
        <div style={{ width: "40%", marginBottom: "20px" }}>
          <p className="mb-2">Vehicule</p>

          <Select
            value={selectedFilieres}
            onChange={(options) => setSelectedFilieres(options || [])}
            options={fillieres}
            isMulti // si c'est multi-sélection
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "50px", // hauteur minimum
                height: "50px", // hauteur fixe
              }),
              valueContainer: (provided) => ({
                ...provided,
                height: "50px",
              }),
              input: (provided) => ({
                ...provided,
                margin: "0px",
              }),
              indicatorsContainer: (provided) => ({
                ...provided,
                height: "50px",
              }),
            }}
          />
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
