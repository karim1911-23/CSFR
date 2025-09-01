import React from "react";
import { Modal, Box } from "@mui/material";
import { useCollaborateur } from "../../Contexts/CollaborateurContext";

import { useCollaborateurPage } from "../../Contexts/CollaborateurPage";
import DeleteCollaborateur from "./DeleteCollaborateur";
import ShowCollaborateur from "./ShowCollaborateur";
import EditCollaborateur from "./EditCollaborateur";

const styleModal = {
  width: "800px",
  maxHeight: "96vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  borderRadius: "12px",
  boxShadow: 24,
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

export default function CollaborateurModal() {
  const {
    showCollab,
    setShowCollab,
    deleteCollab,
    setDeleteCollab,
    editCollab,
    setEditCollab,
  } = useCollaborateurPage();

  return (
    <>
      <Modal open={deleteCollab} onClose={() => setDeleteCollab(false)}>
          <DeleteCollaborateur />
      </Modal>

      <Modal open={showCollab} onClose={() => setShowCollab(false)}>
        <Box sx={styleModal}>
          <ShowCollaborateur />
        </Box>
      </Modal>

      <Modal open={editCollab} onClose={() => setEditCollab(false)}>
        <Box sx={styleModal}>
          <EditCollaborateur />
        </Box>
      </Modal>
    </>
  );
}
