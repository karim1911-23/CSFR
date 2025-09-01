import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Paper,
  TableContainer,
  CircularProgress,
  Typography,
  Box,
  TablePagination,
  TextField,
  InputAdornment,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { useRegion } from "../../Contexts/RegionContexte";

export default function TableRegion() {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const { clicked, setclicked } = useRegion();

  useEffect(() => {
    const fetchRegions = async () => {
      try {
        const res = await axios.get(
          process.env.REACT_APP_API_URL + "api/admin/region/all",
          {
            headers: {
              Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            },
          }
        );
        setRegions(res.data);
      } catch (error) {
        console.error("Erreur lors de la récupération des régions :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRegions();
  }, [clicked]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleEditClick = (region) => {
    setEditingId(region.id);
    setEditedName(region.nom);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedName("");
  };

  const handleUpdateRegion = async (id) => {
    if (!editedName.trim()) return;

    setIsUpdating(true);
    try {
      const response = await axios.put(
        process.env.REACT_APP_API_URL + `api/admin/region/update`,
        { id, nom: editedName },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        setclicked(clicked + 1); // Rafraîchir les données
        setEditingId(null);
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredRegions = regions.filter((region) =>
    region.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ width: "100%" }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Rechercher une région..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
        }}
      />

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <TableContainer>
          {loading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : filteredRegions.length === 0 ? (
            <Box display="flex" justifyContent="center" p={3}>
              <Typography color="text.secondary">
                {searchTerm
                  ? "Aucune région correspondante"
                  : "Aucune région trouvée"}
              </Typography>
            </Box>
          ) : (
            <>
              <Table>
                <TableHead sx={{ bgcolor: "background.default" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Région</TableCell>
                    <TableCell align="right" sx={{ fontWeight: "bold" }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredRegions
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((region) => (
                      <TableRow key={region.id} hover>
                        <TableCell>{region.id}</TableCell>
                        <TableCell>
                          {editingId === region.id ? (
                            <TextField
                              value={editedName}
                              onChange={(e) => setEditedName(e.target.value)}
                              size="small"
                              fullWidth
                              autoFocus
                            />
                          ) : (
                            region.nom
                          )}
                        </TableCell>
                        <TableCell align="right">
                          {editingId === region.id ? (
                            <>
                              <IconButton
                                onClick={() => handleUpdateRegion(region.id)}
                                color="primary"
                                disabled={isUpdating}
                                size="small"
                              >
                                {isUpdating ? (
                                  <CircularProgress size={24} />
                                ) : (
                                  <CheckIcon fontSize="small" />
                                )}
                              </IconButton>
                              <IconButton
                                onClick={handleCancelEdit}
                                color="error"
                                size="small"
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                            </>
                          ) : (
                            <IconButton
                              onClick={() => handleEditClick(region)}
                              color="primary"
                              size="small"
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>

              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={filteredRegions.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                labelRowsPerPage="Lignes par page:"
              />
            </>
          )}
        </TableContainer>
      </Paper>
    </Box>
  );
}
