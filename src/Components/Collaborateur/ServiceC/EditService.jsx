import React, { useEffect, useState } from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { ServiceCollabService } from "../../../Services/Collaborateur/ServiceCollabService";

export default function EditService() {
  const { setopenEditService, idEditService, clicked, setclicked } =
    useCollaborateur();
  const [serviceValue, setServiceValue] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await ServiceCollabService.getById(idEditService);
        setServiceValue(res.service);
      } catch (error) {
        console.error("Erreur lors du chargement du service :", error);
      }
    };

    if (idEditService) {
      fetchService();
    }
  }, [idEditService]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditService,
        service: serviceValue,
      };
      await ServiceCollabService.update(data);
      setopenEditService(false);
      setclicked(clicked + 1);
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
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
        <p style={{ fontSize: "20px" }}>Modifier Service</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditService(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Service"
          value={serviceValue}
          onChange={(e) => setServiceValue(e.target.value)}
        />
        <button
          onClick={handleUpdate}
          style={{
            width: "100%",
            textAlign: "center",
            height: "40px",
            marginTop: "10px",
            backgroundColor: "#0f344c",
            borderRadius: "5px",
            color: "white",
            boxShadow: "0 17px 12px rgba(0, 0, 0, 0.2)",
          }}
        >
          Enregistrer
        </button>
      </div>
    </div>
  );
}
