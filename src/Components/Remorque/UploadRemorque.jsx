import React, { useState } from "react";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import LinearProgress from "@mui/material/LinearProgress";
import CancelIcon from "@mui/icons-material/Cancel";
import { UploadExcel } from "../../Services/Collaborateur/UploadExcel";
import axios from "axios";
import { useCollaborateur } from "../../Contexts/CollaborateurContext";
import { useVehicule } from "../../Contexts/VehiculeContext";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import { useToast } from "../../Contexts/ToastContext";
export default function UploadRemorque() {
  const { clickedRemorque, setclickedRemorque, setremorque } = useRemorque();
  const { showHideToast } = useToast();

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", selectedFile); // "file" doit correspondre au @RequestParam("file") côté backend

    try {
      const response = await axios.post(
        process.env.REACT_APP_API_URL + "api/admin/uploadRemorque",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setProgress(percentCompleted);
          },
        }
      );

      if (response.status === 200) {
        console.log("Upload réussi");
        setremorque(false);
        setUploading(false);

        setSelectedFile(null);
        setclickedRemorque(clickedRemorque + 1);
        showHideToast("Importation terminer avec succes");
      }
    } catch (error) {
      console.error("Erreur lors de l'upload :", error);
      showHideToast(
        "Erreur lors de l'importation ,fomat non respecter",
        "error"
      );
    }
  };

  async function download() {
    try {
      const res = await UploadExcel.genrateR();

      if (res.status === 200) {
        const blob = new Blob([res.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Remorque.xlsx"; // ✅ Nom ici aussi
        a.target = "_blank"; // (optionnel mais recommandé)
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        showHideToast("Échec de génération du fichier Excel", "error");
      }
    } catch (error) {
      console.error("Erreur lors de la génération du fichier Excel:", error);
    }
  }

  return (
    <div
      style={{
        width: "430px",
        height: "330px",
        padding: "20px",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: "white",
        borderRadius: "10px",
        boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Titre + Fermer */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: "18px", fontWeight: "600" }}>
          Importer un fichier
        </h2>
        <CancelIcon
          onClick={() => setremorque(false)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
          }}
        />
      </div>

      {/* Bouton de téléchargement du modèle */}
      <div style={{ marginTop: "10px" }}>
        <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "5px" }}>
          Veuillez suivre strictement le modèle pour éviter les erreurs à
          l'importation.
        </p>
        <button
          onClick={download}
          style={{
            backgroundColor: "#E5E7EB",
            border: "none",
            padding: "6px 10px",
            borderRadius: "6px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "14px",
          }}
        >
          <DownloadIcon fontSize="small" />
          Télécharger le modèle
        </button>
      </div>

      {/* Zone d'upload */}
      <label
        htmlFor="upload-file"
        style={{
          flex: 1,
          border: "2px dashed #93c5fd",
          borderRadius: "8px",
          marginTop: "15px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <CloudUploadIcon style={{ fontSize: 40, color: "#3B82F6" }} />
        <p style={{ color: "#6b7280", marginTop: "8px" }}>
          Cliquez pour sélectionner un fichier
        </p>
        <input
          id="upload-file"
          type="file"
          accept=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </label>

      {/* Nom du fichier sélectionné */}
      {selectedFile && (
        <p
          style={{
            fontSize: "14px",
            color: "#374151",
            marginTop: "8px",
            textAlign: "center",
          }}
        >
          📄 {selectedFile.name}
        </p>
      )}

      {/* Barre de progression */}
      {uploading && (
        <div style={{ marginTop: "10px" }}>
          <LinearProgress variant="determinate" value={progress} />
        </div>
      )}

      {/* Bouton Importer */}
      <button
        disabled={!selectedFile || uploading}
        onClick={handleUpload}
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: selectedFile ? "#0f344c" : "#0c5381",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: selectedFile ? "pointer" : "not-allowed",
          fontWeight: "500",
        }}
      >
        {uploading ? "Importation..." : "Importer"}
      </button>
    </div>
  );
}
