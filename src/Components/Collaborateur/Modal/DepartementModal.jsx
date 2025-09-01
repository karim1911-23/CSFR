import { Modal } from "@mui/material";
import React from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import NewSite from "../SiteC/NewSite";
import EditSite from "../SiteC/EditSite";
import DeleteSite from "../SiteC/DeleteSite";
import NewDepartement from "../Departement/NewDepartement";
import EditDepartement from "../Departement/EditDepartement";
import DeleteDepartement from "../Departement/DeleteDepartement";

export default function DepartementModal() {
  const {
    openNewDepartement,
    setopenNewDepartement,
    openEditDepartement,
    setopenEditDepartement,
    openDeleteDepartement,
    setopenDeleteDepartement,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewDepartement} onClose={() => setopenNewDepartement(!openNewDepartement)}>
        <div>
          <NewDepartement />
        </div>
      </Modal>
      <Modal open={openEditDepartement} onClose={() => setopenEditDepartement(!openEditDepartement)}>
        <div>
          <EditDepartement />
        </div>
      </Modal>
      <Modal
        open={openDeleteDepartement}
        onClose={() => setopenDeleteDepartement(!openDeleteDepartement)}
      >
        <div>
          <DeleteDepartement />
        </div>
      </Modal>
    </div>
  );
}
