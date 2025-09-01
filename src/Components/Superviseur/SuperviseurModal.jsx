import React from "react";
import { Modal } from "@mui/material";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import DeleteSuperviseur from "./DeleteSuperviseur";
import EditSupervisur from "./EditSupervisur";
import ShowSuperviseur from "./ShowSuperviseur";


export default function SuperviseurModal() {
  const {
    showSuperviseur,
    setshowSuperviseur,
    setdeleteSuperviseur,
    deleteSuperviseur,
    editSuperviseur,
    seteditSuperviseur,
  } = useSuperviseur();

  return (
    <div>
      <div>
        <Modal
          open={deleteSuperviseur}
          onClose={() => setdeleteSuperviseur(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <DeleteSuperviseur />
        </Modal>
      </div>
      <div>
        <Modal
          open={showSuperviseur}
          onClose={() => setshowSuperviseur(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <ShowSuperviseur />
        </Modal>
      </div>
      <div>
        <Modal
          open={editSuperviseur}
          onClose={() => seteditSuperviseur(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <EditSupervisur />
        </Modal>
      </div>
    </div>
  );
}
