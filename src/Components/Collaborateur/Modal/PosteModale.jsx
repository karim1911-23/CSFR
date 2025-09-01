import { Modal } from "@mui/material";
import React from "react";
import NewPoste from "../Poste/NewPoste";
import EditPoste from "../Poste/EditPoste";
import DeletePoste from "../Poste/DeletePoste";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";

export default function PosteModale() {
  const {
    openNewPoste,
    setopenNewPoste,
    openEditPoste,
    setopenEditPoste,
    openDeletePoste,
    setopenDeletePoste,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewPoste} onClose={() => setopenNewPoste(!openNewPoste)}>
        <div>
          <NewPoste />
        </div>
      </Modal>
      <Modal
        open={openEditPoste}
        onClose={() => setopenEditPoste(!openEditPoste)}
      >
        <div>
          <EditPoste />
        </div>
      </Modal>
      <Modal
        open={openDeletePoste}
        onClose={() => setopenDeletePoste(!openDeletePoste)}
      >
        <div>
          <DeletePoste />
        </div>
      </Modal>
    </div>
  );
}
