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
  Rating,
} from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { ClientService } from "../../Services/ClientService";
import { useClient } from "../../Contexts/ClientContexte";
import { useNavigate } from "react-router-dom";

export default function ClientRecent() {
  const theme = useTheme();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { setshowClient, setshowClientId } = useClient();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchLastClients = async () => {
      try {
        const response = await ClientService.getlast3();
        setClients(response);
      } catch (err) {
        setError(err.message);
        console.error("Erreur lors de la récupération des clients:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLastClients();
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
          <BusinessIcon fontSize="small" />
          Derniers clients enregistrés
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
        <Table stickyHeader aria-label="table des derniers clients">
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
                Client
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
                        <Box>
                          <Skeleton variant="text" width={120} />
                          <Skeleton variant="text" width={80} />
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <Skeleton variant="text" width={100} />
                        <Skeleton variant="text" width={100} />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={120} />
                    </TableCell>
                    <TableCell align="center">
                      <Skeleton variant="circular" width={40} height={40} />
                    </TableCell>
                  </TableRow>
                ))
              : clients.map((client) => (
                  <TableRow
                    key={client.id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    {" "}
                    <TableCell>
                      <Chip
                        label={`#${client.id}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          alt={client.nom}
                          src={client.logo}
                          sx={{
                            width: 40,
                            height: 40,
                          }}
                        ></Avatar>
                        <Box>
                          <Typography variant="body1" fontWeight={500}>
                            {client.nom}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(client.createdAt).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Voir détails" arrow>
                        <IconButton
                          color="info"
                          aria-label="Voir détails"
                          onClick={() => {
                            navigate("/cs/client");
                            setshowClient(true);
                            setshowClientId(client.id);
                          }}
                          sx={{
                            "&:hover": {
                              backgroundColor: theme.palette.info.light,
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

      {!loading && clients.length === 0 && (
        <Box
          sx={{
            p: 3,
            textAlign: "center",
            color: theme.palette.text.secondary,
          }}
        >
          <Typography variant="body2">Aucun client récent trouvé</Typography>
        </Box>
      )}
    </Box>
  );
}
