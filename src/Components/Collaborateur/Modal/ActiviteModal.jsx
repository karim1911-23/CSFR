import { Modal } from "@mui/material";
import React from "react";
import NewPoste from "../Poste/NewPoste";
import EditPoste from "../Poste/EditPoste";
import DeletePoste from "../Poste/DeletePoste";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import NewActivite from "../Activite/NewActivite";
import EditActivite from "../Activite/EditActivite";
import DeleteActivite from "../Activite/DeleteActivite";

export default function ActiviteModal() {
  const {
    openNewActivite,
    setopenNewActivite,
    openEditActivite,
    setopenEditActivite,
    openDeleteActivite,
    setopenDeleteActivite,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewActivite} onClose={() => setopenNewActivite(!openNewActivite)}>
        <div>
          <NewActivite />
        </div>
      </Modal>
      <Modal
        open={openEditActivite}
        onClose={() => setopenEditActivite(!openEditActivite)}
      >
        <div>
          <EditActivite />
        </div>
      </Modal>
      <Modal
        open={openDeleteActivite}
        onClose={() => setopenDeleteActivite(!openDeleteActivite)}
      >
        <div>
          <DeleteActivite />
        </div>
      </Modal>
    </div>
  );
}
