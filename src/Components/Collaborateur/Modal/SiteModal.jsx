import { Modal } from "@mui/material";
import React from "react";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import NewSite from "../SiteC/NewSite";
import EditSite from "../SiteC/EditSite";
import DeleteSite from "../SiteC/DeleteSite";

export default function SiteModal() {
  const {
    openNewSite,
    setopenNewSite,
    openEditSite,
    setopenEditSite,
    openDeleteSite,
    setopenDeleteSite,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewSite} onClose={() => setopenNewSite(!openNewSite)}>
        <div>
          <NewSite />
        </div>
      </Modal>
      <Modal open={openEditSite} onClose={() => setopenEditSite(!openEditSite)}>
        <div>
          <EditSite />
        </div>
      </Modal>
      <Modal
        open={openDeleteSite}
        onClose={() => setopenDeleteSite(!openDeleteSite)}
      >
        <div>
          <DeleteSite />
        </div>
      </Modal>
    </div>
  );
}
