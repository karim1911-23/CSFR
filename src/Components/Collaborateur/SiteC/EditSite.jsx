import React, { useEffect, useState } from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputStyle } from "../../../utils/Styles";
import { SiteService } from "../../../Services/Collaborateur/SiteService";

export default function EditSite() {
  const { setopenEditSite, idEditSite, clicked, setclicked } =
    useCollaborateur();
  const [siteValue, setSiteValue] = useState("");

  useEffect(() => {
    const fetchSite = async () => {
      try {
        const res = await SiteService.getById(idEditSite);
        setSiteValue(res.site);
      } catch (error) {
        console.error("Erreur lors du chargement du site :", error);
      }
    };

    if (idEditSite) {
      fetchSite();
    }
  }, [idEditSite]);

  const handleUpdate = async () => {
    try {
      const data = {
        id: idEditSite,
        site: siteValue,
      };
      await SiteService.update(data);
      setopenEditSite(false);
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
        <p style={{ fontSize: "20px" }}>Modifier Site</p>
        <CancelIcon
          style={{ fontSize: "29px", cursor: "pointer" }}
          onClick={() => setopenEditSite(false)}
        />
      </div>
      <div style={{ width: "95%", margin: "auto", marginTop: "40px" }}>
        <input
          style={inputStyle}
          placeholder="Site"
          value={siteValue}
          onChange={(e) => setSiteValue(e.target.value)}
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
