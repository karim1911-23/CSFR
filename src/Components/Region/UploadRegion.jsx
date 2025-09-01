import React, { useRef, useState } from "react";
import {
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import axios from "axios";
import { useRegion } from "../../Contexts/RegionContexte";

export default function UploadRegion() {
  const fileInputRef = useRef();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const { clicked, setclicked } = useRegion();

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        process.env.REACT_APP_API_URL + "api/admin/uploadR",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        setSuccess(true);
        setclicked(clicked + 1);
      }
    } catch (error) {
      console.error("Erreur lors de l'importation :", error);
      setError(error.response?.data?.message || "Erreur lors de l'importation");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={2}>
        <input
          type="file"
          accept=".xlsx, .xls"
          ref={fileInputRef}
          onChange={handleUpload}
          style={{ display: "none" }}
          disabled={isUploading}
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<UploadFileIcon />}
          onClick={() => fileInputRef.current.click()}
          disabled={isUploading}
          sx={{
            textTransform: "none",
            px: 3,
            py: 1,
            borderRadius: 1,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
              backgroundColor: "primary.dark",
            },
          }}
        >
          {isUploading ? "Import en cours..." : "Importer fichier Excel"}
        </Button>

        {isUploading && <CircularProgress size={24} />}
      </Box>

    
    </Box>
  );
}
