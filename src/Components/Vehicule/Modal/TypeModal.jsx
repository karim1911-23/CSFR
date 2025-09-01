import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewType from "../Type/NewType";
import EditType from "../Type/EditType";
import DeleteType from "../Type/DeleteType";

export default function TypeModal() {
  const {
    openNewType,
    setopenNewType,
    openEditType,
    setopenEditType,
    openDeleteType,
    setopenDeleteType,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewType} onClose={() => setopenNewType(!openNewType)}>
        <div>
          <NewType />
        </div>
      </Modal>
      <Modal
        open={openEditType}
        onClose={() => setopenEditType(!openEditType)}
      >
        <div>
          <EditType />
        </div>
      </Modal>
      <Modal
        open={openDeleteType}
        onClose={() => setopenDeleteType(!openDeleteType)}
      >
        <div>
          <DeleteType />
        </div>
      </Modal>
    </div>
  );
}