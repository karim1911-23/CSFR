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
  Box,
  Skeleton,
  useTheme,
  Chip,
  Avatar,
  Tooltip,
  Badge,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { useCollaborateurPage } from "../../Contexts/CollaborateurPage";
import { useNavigate } from "react-router-dom";

export default function CollaborateurRecent() {
  const theme = useTheme();
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { setShowCollab, setShowCollabId } = useCollaborateurPage();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchLastCollaborateurs = async () => {
      try {
        const response = await CollaborateurService.getlast3();
        setCollaborateurs(response);
      } catch (err) {
        setError(err.message);
        console.error(
          "Erreur lors de la récupération des collaborateurs:",
          err
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLastCollaborateurs();
  }, []);

  if (error) {
    return (
      <Box
        sx={{
          p: 2,
          backgroundColor: theme.palette.error.light,
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography color="error" variant="body2">
          Erreur lors du chargement des données: {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        overflow: "hidden",
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        boxShadow: theme.shadows[1],
      }}
    >
      <Box
        sx={{
          p: 2,
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <PersonIcon fontSize="small" />
          Derniers collaborateurs enregistrés
        </Typography>
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          maxHeight: 440,
          borderRadius: 0,
          boxShadow: "none",
        }}
      >
        <Table stickyHeader aria-label="table des derniers collaborateurs">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                Id
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                Nom
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <EventIcon fontSize="small" />
                  Enregistré le
                </Box>
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  backgroundColor: theme.palette.grey[100],
                  fontWeight: 600,
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? [1, 2, 3].map((item) => (
                  <TableRow key={item}>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Skeleton variant="circular" width={40} height={40} />
                        <Skeleton variant="text" width={100} />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={80} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={120} />
                    </TableCell>
                    <TableCell align="center">
                      <Skeleton variant="circular" width={40} height={40} />
                    </TableCell>
                  </TableRow>
                ))
              : collaborateurs.map((collaborateur) => (
                  <TableRow
                    key={collaborateur.id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    <TableCell>
                      {" "}
                      <Chip
                        label={`#${collaborateur.id}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Typography variant="body1" fontWeight={500}>
                          {collaborateur.nom} {collaborateur.prenom}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {collaborateur.createdAt}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Voir profil" arrow>
                        <IconButton
                          color="secondary"
                          aria-label="Voir profil"
                          onClick={() => {
                            navigate("/cs/collaborateurs");
                            setShowCollabId(collaborateur.id);
                            setShowCollab(true);
                          }}
                          sx={{
                            "&:hover": {
                              backgroundColor: theme.palette.secondary.light,
                            },
                          }}
                        >
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>

      {!loading && collaborateurs.length === 0 && (
        <Box
          sx={{
            p: 3,
            textAlign: "center",
            color: theme.palette.text.secondary,
          }}
        >
          <Typography variant="body2">
            Aucun collaborateur récent trouvé
          </Typography>
        </Box>
      )}
    </Box>
  );
}
