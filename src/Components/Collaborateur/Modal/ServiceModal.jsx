import { Modal } from "@mui/material";
import React from "react";
import NewPoste from "../Poste/NewPoste";
import EditPoste from "../Poste/EditPoste";
import DeletePoste from "../Poste/DeletePoste";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import NewService from "../ServiceC/NewService";
import EditService from "../ServiceC/EditService";
import DeleteService from "../ServiceC/DeleteService";

export default function ServiceModal() {
  const {
    openNewService,
    setopenNewService,
    openEditService,
    setopenEditService,
    openDeleteService,
    setopenDeleteService,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewService} onClose={() => setopenNewService(!openNewService)}>
        <div>
          <NewService/>
        </div>
      </Modal>
      <Modal
        open={openEditService}
        onClose={() => setopenEditService(!openEditService)}
      >
        <div>
          <EditService />
        </div>
      </Modal>
      <Modal
        open={openDeleteService}
        onClose={() => setopenDeleteService(!openDeleteService)}
      >
        <div>
          <DeleteService />
        </div>
      </Modal>
    </div>
  );
}
