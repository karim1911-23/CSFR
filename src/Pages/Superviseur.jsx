import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Modal,
  Paper,
  TextField,
  Typography,
  InputAdornment,
  useTheme,
} from "@mui/material";
import {
  Groups as GroupsIcon,
  Add as AddIcon,
  FormatListBulleted as ListIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import NewSuperviseur from "../Components/Superviseur/NewSuperviseur";
import TableSuperviseur from "../Components/Superviseur/TableSuperviseur";
import SuperviseurModal from "../Components/Superviseur/SuperviseurModal";
import { useSuperviseur } from "../Contexts/SuperviseurContext";

export default function Superviseur() {
  const theme = useTheme();
  const { openAdd, setOpenAdd } = useSuperviseur();
  const [searchSuperviseur, setSearchSuperviseur] = useState("");

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Modal pour ajouter un superviseur */}
      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "56%",
            transform: "translate(-50%, -50%)",
            width: 800,
            borderRadius: 2,
          }}
        >
          <NewSuperviseur />
        </Box>
      </Modal>

      <SuperviseurModal />

      {/* En-tête de page */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 4,
          [theme.breakpoints.down("sm")]: {
            flexDirection: "column",
            alignItems: "flex-start",
          },
        }}
      >
        <GroupsIcon
          sx={{
            fontSize: 30,
            mr: 1,
            ml: 4,
            color: "#414652",
          }}
        />
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 600,
            color: "#414652",
            fontSize: "25px",
          }}
        >
          Gestion des Superviseurs
        </Typography>
      </Box>

      {/* Carte principale */}
      <Paper
        elevation={3}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          mb: 3,
        }}
      >
        {/* En-tête de section */}
        <Box
          sx={{
            backgroundColor: "#414652",
            py: 2,
            px: 3,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", color: "white" }}>
            <ListIcon sx={{ mr: 1.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              Liste des Superviseurs
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              width: { xs: "100%", sm: "auto" },
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <TextField
              placeholder="Rechercher..."
              size="small"
              sx={{
                backgroundColor: "rgba(255,255,255,0.2)",
                borderRadius: 1,
                "& .MuiOutlinedInput-root": {
                  color: "white",
                  "& fieldset": {
                    border: "none",
                  },
                  "& input::placeholder": {
                    color: "rgba(255,255,255,0.7)",
                  },
                },
                [theme.breakpoints.down("sm")]: {
                  width: "100%",
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "rgba(255,255,255,0.7)" }} />
                  </InputAdornment>
                ),
              }}
              value={searchSuperviseur}
              onChange={(e) => setSearchSuperviseur(e.target.value)}
            />

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenAdd(true)}
              sx={{
                backgroundColor: "white",
                color: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
                [theme.breakpoints.down("sm")]: {
                  width: "100%",
                },
              }}
            >
              Ajouter
            </Button>
          </Box>
        </Box>

        {/* Tableau */}
        <Box sx={{ p: 3 }}>
          <TableSuperviseur />
        </Box>
      </Paper>
    </Container>
  );
}
