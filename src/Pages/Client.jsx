import React from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  InputAdornment,
  TextField,
  Typography,
  useTheme,
  styled,
  Modal,
} from "@mui/material";
import PublicIcon from "@mui/icons-material/Public"; // Pour une région géographique globale

import {
  Business as BusinessIcon,
  Add as AddIcon,
  FormatListBulleted as ListIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import TableClient from "../Components/Client/TableClient";
import NewClient from "../Components/Client/NewClient";
import ClientModal from "../Components/Client/ClientModal";
import { useClient } from "../Contexts/ClientContexte";
import { useRegion } from "../Contexts/RegionContexte";
import RegionModal from "../Components/Region/RegionModal";

// Styles personnalisés
const GradientHeader = styled(Box)(({ theme }) => ({
  background: "#414652",
  padding: theme.spacing(2, 3),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: theme.palette.common.white,
}));

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  maxWidth: "90vw",
  maxHeight: "90vh",
  bgcolor: "background.paper",
  borderRadius: "12px",
  boxShadow: 24,
  p: 0,
  overflowY: "auto",
};

export default function Client() {
  const theme = useTheme();
  const { openAdd, setOpenAdd, searchClient, setsearchClient } = useClient();
  const { openAddRegion, setOpenAddRegion } = useRegion();
  return (
    <Container
      maxWidth="xl"
      sx={{ py: 3, backgroundColor: "#f5f7fa", minHeight: "100vh" }}
    >
      {/* Modal pour ajouter un nouveau client */}
      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <NewClient />
        </Box>
      </Modal>
      <Modal
        open={openAddRegion}
        onClose={() => setOpenAddRegion(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
          <RegionModal />
        
      </Modal>

      {/* Autre modal */}
      <ClientModal />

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
        <BusinessIcon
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
            fontWeight: 700,
            color: "#414652",
            fontSize: "25px",
          }}
        >
          Gestion des Clients
        </Typography>
      </Box>
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "2%",
          padding: "10px",
        }}
      >
        <PublicIcon
          sx={{ fontSize: 33, cursor: "pointer" }}
          onClick={() => setOpenAddRegion(true)}
        />
      </div>
      {/* Carte principale */}
      <Paper
        elevation={3}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          mb: 3,
        }}
      >
        {/* En-tête de la carte - REMOVED THEME PROP HERE */}
        <GradientHeader>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <ListIcon sx={{ mr: 1.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              Liste des Clients
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              [theme.breakpoints.down("sm")]: {
                flexDirection: "column",
                width: "100%",
              },
            }}
          >
            <TextField
              size="small"
              placeholder="Rechercher..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "rgba(255,255,255,0.7)" }} />
                  </InputAdornment>
                ),
                sx: {
                  backgroundColor: "rgba(255,255,255,0.2)",
                  borderRadius: "4px",
                  color: "white",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                  "& input::placeholder": {
                    color: "rgba(255,255,255,0.7)",
                  },
                  [theme.breakpoints.down("sm")]: {
                    width: "100%",
                  },
                },
              }}
              value={searchClient}
              onChange={(e) => setsearchClient(e.target.value)}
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
        </GradientHeader>

        {/* Contenu du tableau */}
        <Box sx={{ p: 3 }}>
          <TableClient />
        </Box>
      </Paper>
    </Container>
  );
}
