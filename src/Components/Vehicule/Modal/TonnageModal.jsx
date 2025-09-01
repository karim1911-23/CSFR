import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewTonnage from "../Tonnage/NewTonnage";
import EditTonnage from "../Tonnage/EditTonnage";
import DeleteTonnage from "../Tonnage/DeleteTonnage";

export default function TonnageModal() {
  const {
    openNewTonnage,
    setopenNewTonnage,
    openEditTonnage,
    setopenEditTonnage,
    openDeleteTonnage,
    setopenDeleteTonnage,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewTonnage} onClose={() => setopenNewTonnage(!openNewTonnage)}>
        <div>
          <NewTonnage />
        </div>
      </Modal>
      <Modal
        open={openEditTonnage}
        onClose={() => setopenEditTonnage(!openEditTonnage)}
      >
        <div>
          <EditTonnage />
        </div>
      </Modal>
      <Modal
        open={openDeleteTonnage}
        onClose={() => setopenDeleteTonnage(!openDeleteTonnage)}
      >
        <div>
          <DeleteTonnage />
        </div>
      </Modal>
    </div>
  );
}