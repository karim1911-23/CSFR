import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewProprieteCarteGrise from "../ProprieteCarteGrise/NewProprieteCarteGrise";
import EditProprieteCarteGrise from "../ProprieteCarteGrise/EditProprieteCarteGrise";
import DeleteProprieteCarteGrise from "../ProprieteCarteGrise/DeleteProprieteCarteGrise";

export default function ProprieteCarteGriseModal() {
  const {
    openNewProprieteCarteGrise,
    setopenNewProprieteCarteGrise,
    openEditProprieteCarteGrise,
    setopenEditProprieteCarteGrise,
    openDeleteProprieteCarteGrise,
    setopenDeleteProprieteCarteGrise,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewProprieteCarteGrise} onClose={() => setopenNewProprieteCarteGrise(!openNewProprieteCarteGrise)}>
        <div>
          <NewProprieteCarteGrise />
        </div>
      </Modal>
      <Modal
        open={openEditProprieteCarteGrise}
        onClose={() => setopenEditProprieteCarteGrise(!openEditProprieteCarteGrise)}
      >
        <div>
          <EditProprieteCarteGrise />
        </div>
      </Modal>
      <Modal
        open={openDeleteProprieteCarteGrise}
        onClose={() => setopenDeleteProprieteCarteGrise(!openDeleteProprieteCarteGrise)}
      >
        <div>
          <DeleteProprieteCarteGrise />
        </div>
      </Modal>
    </div>
  );
}