import React from "react";
import { Modal } from "@mui/material";
import { useClient } from "../../Contexts/ClientContexte";
import EditClient from "./EditClient";
import ShowClient from "./ShowClient";
import DeleteClient from "./DeleteClient";


export default function ClientModal() {
  const {
    showClient,
    setshowClient,
    setdeleteClient,
    deleteClient,
    editClient,
    seteditClient,
  } = useClient();

  return (
    <div>
      <div>
        <Modal
          open={deleteClient}
          onClose={() => setdeleteClient(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <DeleteClient />
        </Modal>
      </div>
      <div>
        <Modal
          open={showClient}
          onClose={() => setshowClient(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <ShowClient />
        </Modal>
      </div>
      <div>
        <Modal
          open={editClient}
          onClose={() => seteditClient(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <EditClient />
        </Modal>
      </div>
    </div>
  );
}
