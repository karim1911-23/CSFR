import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewModele from "../Modele/NewModele";
import EditModele from "../Modele/EditModele";
import DeleteModele from "../Modele/DeleteModele";

export default function ModeleModal() {
  const {
    openNewModele,
    setopenNewModele,
    openEditModele,
    setopenEditModele,
    openDeleteModele,
    setopenDeleteModele,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewModele} onClose={() => setopenNewModele(!openNewModele)}>
        <div>
          <NewModele />
        </div>
      </Modal>
      <Modal
        open={openEditModele}
        onClose={() => setopenEditModele(!openEditModele)}
      >
        <div>
          <EditModele />
        </div>
      </Modal>
      <Modal
        open={openDeleteModele}
        onClose={() => setopenDeleteModele(!openDeleteModele)}
      >
        <div>
          <DeleteModele />
        </div>
      </Modal>
    </div>
  );
}