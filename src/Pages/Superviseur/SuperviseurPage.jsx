import React from "react";
import Header from "../../Components/SuperviseurPage/Header";
import TableSuperviseurPage from "../../Components/SuperviseurPage/TableSuperviseurPage";
import { Modal, Box, Button, Typography } from "@mui/material";
import ModalAdd from "../../Components/SuperviseurPage/ModalAdd";
import { useHabillage } from "../../Contexts/HabillageContexte";
import ShowHabillage from "../../Components/SuperviseurPage/ShowHabillage";
import AddIcon from "@mui/icons-material/Add";

export default function SuperviseurPage() {
  const [open, setOpen] = React.useState(false);
  const { habillage, setHabillage } = useHabillage();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "#f5f5f5", boxShadow: 1 }}>
        <Header />
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          bgcolor: "#f8fafc",
          p: 3,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Title and Add Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#2d4e4f",
              fontWeight: "bold",
            }}
          >
            Bienvenue, {sessionStorage.getItem("username") || "Superviseur"}
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
            sx={{
              bgcolor: "#2d4e4f",
              "&:hover": { bgcolor: "#1d3e3f" },
            }}
          >
            Ajouter
          </Button>
        </Box>

        {/* Table Container */}
        <Box
          sx={{
            flexGrow: 1,
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: 1,
            p: 2,
            overflow: "hidden",
          }}
        >
          <TableSuperviseurPage />
        </Box>
      </Box>

      {/* Modals */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box>
          <ModalAdd onClose={() => setOpen(false)} />
        </Box>
      </Modal>

      <Modal open={habillage} onClose={() => setHabillage(false)}>
        <Box>
          <ShowHabillage />
        </Box>
      </Modal>
    </Box>
  );
}
