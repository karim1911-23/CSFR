import { Modal } from "@mui/material";
import React from "react";
import { useVehicule } from "../../../Contexts/VehiculeContext";
import NewMarque from "../Marque/NewMarque";
import EditMarque from "../Marque/EditMarque";
import DeleteMarque from "../Marque/DeleteMarque";

export default function MarqueModal() {
  const {
    openNewMarque,
    setopenNewMarque,
    openEditMarque,
    setopenEditMarque,
    openDeleteMarque,
    setopenDeleteMarque,
  } = useVehicule();
  return (
    <div>
      <Modal open={openNewMarque} onClose={() => setopenNewMarque(!openNewMarque)}>
        <div>
          <NewMarque />
        </div>
      </Modal>
      <Modal
        open={openEditMarque}
        onClose={() => setopenEditMarque(!openEditMarque)}
      >
        <div>
          <EditMarque />
        </div>
      </Modal>
      <Modal
        open={openDeleteMarque}
        onClose={() => setopenDeleteMarque(!openDeleteMarque)}
      >
        <div>
          <DeleteMarque />
        </div>
      </Modal>
    </div>
  );
}