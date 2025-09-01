import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewLieuArret from "../LieuArret/NewLieuArret";
import EditLieuArret from "../LieuArret/EditLieuArret";
import DeleteLieuArret from "../LieuArret/DeleteLieuArret";

export default function LieuArretModal() {
  const {
    openNewLieuArret,
    setopenNewLieuArret,
    openEditLieuArret,
    setopenEditLieuArret,
    openDeleteLieuArret,
    setopenDeleteLieuArret,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewLieuArret} onClose={() => setopenNewLieuArret(!openNewLieuArret)}>
        <div>
          <NewLieuArret />
        </div>
      </Modal>
      <Modal
        open={openEditLieuArret}
        onClose={() => setopenEditLieuArret(!openEditLieuArret)}
      >
        <div>
          <EditLieuArret />
        </div>
      </Modal>
      <Modal
        open={openDeleteLieuArret}
        onClose={() => setopenDeleteLieuArret(!openDeleteLieuArret)}
      >
        <div>
          <DeleteLieuArret />
        </div>
      </Modal>
    </div>
  );
}