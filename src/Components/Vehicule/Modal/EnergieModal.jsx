import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewEnergie from "../Energie/NewEnergie";
import EditEnergie from "../Energie/EditEnergie";
import DeleteEnergie from "../Energie/DeleteEnergie";

export default function EnergieModal() {
  const {
    openNewEnergie,
    setopenNewEnergie,
    openEditEnergie,
    setopenEditEnergie,
    openDeleteEnergie,
    setopenDeleteEnergie,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewEnergie} onClose={() => setopenNewEnergie(!openNewEnergie)}>
        <div>
          <NewEnergie />
        </div>
      </Modal>
      <Modal
        open={openEditEnergie}
        onClose={() => setopenEditEnergie(!openEditEnergie)}
      >
        <div>
          <EditEnergie />
        </div>
      </Modal>
      <Modal
        open={openDeleteEnergie}
        onClose={() => setopenDeleteEnergie(!openDeleteEnergie)}
      >
        <div>
          <DeleteEnergie />
        </div>
      </Modal>
    </div>
  );
}