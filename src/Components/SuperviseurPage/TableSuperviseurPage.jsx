import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useHabillage } from "../../Contexts/HabillageContexte";
import axios from "axios";

export default function TableSuperviseurPage() {
  const { setHabillage, setHabillageId } = useHabillage();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { clicked, setClicked } = useHabillage();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({
          url:
            process.env.REACT_APP_API_URL +
            `api/adminuser/habillage/super/${sessionStorage.getItem("userId")}`,
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });

        setData(response.data);
      } catch (err) {
        setError(err.message || "Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [clicked]);

  // Formater la date pour n'afficher que la partie date (sans l'heure)
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("fr-FR");
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error}
      </Alert>
    );
  }

  if (data.length === 0) {
    return (
      <Alert severity="info" sx={{ m: 2 }}>
        Aucune donnée disponible
      </Alert>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ maxWidth: "100%", margin: "auto" ,height:"calc(100vh - 200px)", overflowY: "auto"}}>
      <Table aria-label="tableau des habillages">
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Mois</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Matricule</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Région</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Remarque</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={row.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>{row.id}</TableCell>
              <TableCell>{formatDate(row.dateCreation)}</TableCell>
              <TableCell>
                {row.mois && !row.mois.includes("Invalid") ? row.mois : "N/A"}
              </TableCell>
              <TableCell>{row.matricule || "N/A"}</TableCell>
              <TableCell>{row.region || "N/A"}</TableCell>
              <TableCell>
                {row.remarque ? (
                  <Typography noWrap sx={{ maxWidth: 200 }}>
                    {row.remarque}
                  </Typography>
                ) : (
                  <Typography color="textSecondary" fontStyle="italic">
                    Aucune remarque
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                <IconButton
                  aria-label="détails"
                  onClick={() => {
                    setHabillageId(row.id);
                    setHabillage(true);
                  }}
                  sx={{ color: "#414652" }}
                >
                  <VisibilityIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

// Composant Box manquant (ajoutez-le en haut du fichier si nécessaire)
const Box = ({ children, ...props }) => <div {...props}>{children}</div>;
