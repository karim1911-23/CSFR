import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { inputStyle } from "../../utils/Styles";
import { useState } from "react";
import Select from "react-select";

export default function NewSuperviseur() {
  const { openAdd, setOpenAdd } = useSuperviseur();
  const [selectedFilieres, setSelectedFilieres] = useState([]);
  const [fillieres, setFillieres] = useState([]);
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <div
        style={{
          width: "100%",
          margin: "auto",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#f1f1f1",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
          height: "60px",
          borderBottom: "1px solid #7f7f7f",
          color: "#438d90",
        }}
      >
        <PersonAddAlt1Icon
          style={{ marginLeft: "30px", fontSize: "27px", fontWeight: 600 }}
        />
        <p style={{ marginLeft: "10px", fontSize: "21px", fontWeight: 600 }}>
          Ajouter un Superviseur
        </p>
      </div>
      <div className="w-full  " style={{ height: "440px" }}>
        <div
          className="w-full "
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div className="mt-5" style={{ width: "40%" }}>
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div style={{ width: "40%" }}>
            <p className="mb-2">Mot de passe</p>
            <input style={inputStyle} type="text" required />
          </div>
          <div style={{ width: "40%" }}>
            <p className="mb-2">Confirmer votre mot de passe</p>

            <input style={inputStyle} type="text" required />
          </div>{" "}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div style={{ width: "40%", marginBottom: "30px" }}>
            <p className="mb-2">Client</p>
            <select
              style={{
                width: "100%",
                border: "1px solid #adadad",
                padding:"10px",
                borderRadius:"5px",
                height: "47px",
                fontSize:"18px"
              }}
            >
              <option>1</option>
              <option>1</option>
              <option>1</option>
              <option>1</option>
            </select>
          </div>
          <div style={{ width: "40%", marginBottom: "30px" }}>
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
            />{" "}
          </div>{" "}
        </div>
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
            backgroundColor: "#494949",
            width: "120px",
            height: "40px",
            borderRadius: "5px",
            color: "white",
            display: "flex",
            justifyContent: "center",
            marginRight: "10px",
            boxShadow: "0 10px 12px rgba(0, 0, 0, 0.2)",
          }}
          onClick={() => setOpenAdd(false)}
        >
          <CloseIcon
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
            Annuler
          </p>
        </button>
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
