import React from "react";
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
  Business as BusinessIcon,
  Add as AddIcon,
  FormatListBulleted as ListIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import TableCollaborateur from "../Components/ColllaborateurPage/TableCollaborateur";
import NewCollaborateur from "../Components/ColllaborateurPage/NewCollaborateur";
import CollaborateurModal from "../Components/ColllaborateurPage/CollaborateurModal";
import { useCollaborateurPage } from "../Contexts/CollaborateurPage";
import UploadCollaborateur from "../Components/ColllaborateurPage/UploadCollaborateur";

// Icône Excel SVG
const ExcelIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M8 13v4" />
    <path d="M12 13v4" />
    <path d="M16 13v4" />
    <path d="M8 17h8" />
  </svg>
);

export default function Collaborateur() {
  const theme = useTheme();
  const {
    openAdd,
    setOpenAdd,
    searchCollab,
    setsearchCollab,
    uploadCollab,
    setuploadCollab,
  } = useCollaborateurPage();

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Modal pour ajouter un collaborateur */}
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
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 800,
          }}
        >
          <NewCollaborateur />
        </Box>
      </Modal>

      <Modal open={uploadCollab} onClose={() => setuploadCollab(false)}>
        <UploadCollaborateur />
      </Modal>

      <CollaborateurModal />

      {/* En-tête de page */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
          [theme.breakpoints.down("sm")]: {
            flexDirection: "column",
            alignItems: "flex-start",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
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
              fontWeight: 600,
              color: "#414652",
              fontSize: "25px",
            }}
          >
            Gestion des Collaborateurs
          </Typography>
        </Box>

        <Button
          onClick={() => setuploadCollab(true)}
          variant="contained"
          startIcon={<ExcelIcon />}
          sx={{
            backgroundColor: "#217346",
            color: "white",
            "&:hover": {
              backgroundColor: "#1a5f38",
            },
            [theme.breakpoints.down("sm")]: {
              mt: 2,
              width: "100%",
            },
          }}
        >
          Importer via Excel
        </Button>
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
              Liste des Collaborateurs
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
              value={searchCollab}
              onChange={(e) => setsearchCollab(e.target.value)}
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
          <TableCollaborateur />
        </Box>
      </Paper>
    </Container>
  );
}
