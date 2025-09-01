import React from "react";
import { Modal } from "@mui/material";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import EditVehicule from "./EditVehicule";
import { ShowVehicule } from "./ShowVehicule";
import DeleteVehicule from "./DeleteVehicule"; // ✅ Correct


export default function VehiculeModal() {
  const {
    openAddVehicule,
    setOpenAddVehicule,
    editVehicule,
    setEditVehicule,
    showVehicule,
    setShowVehicule,
    deleteVehicule,
    setDeleteVehicule,
  } = useVehiculePage();

  return (
    <>
   
      <Modal open={editVehicule} onClose={() => setEditVehicule(false)}>
        <EditVehicule />
      </Modal>

      <Modal open={showVehicule} onClose={() => setShowVehicule(false)}>
        <ShowVehicule />
      </Modal>

      <Modal open={deleteVehicule} onClose={() => setDeleteVehicule(false)}>
        <DeleteVehicule />
      </Modal>
    </>
  );
}
