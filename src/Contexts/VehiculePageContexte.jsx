import { createContext, useContext, useState } from "react";

const VehiculePageProvider = createContext();

export default function VehiculePageContexte({ children }) {
  const [openAddVehicule, setOpenAddVehicule] = useState(false);
  const [editVehicule, setEditVehicule] = useState(false);
  const [showVehicule, setShowVehicule] = useState(false);
  const [deleteVehicule, setDeleteVehicule] = useState(false);
  const [vehiculeId, setVehiculeId] = useState(null);
  const [deletevehiculeId, setDeleteVehiculeId] = useState(null);
  const [editvehiculeId, setEditVehiculeId] = useState(null);
  const [clickedvehicule, setclickedVehicule] = useState(0);
  const [searchvehicule, setsearchVehicule] = useState("");
  const [uploadvehicule, setuploadVehicule] = useState(false);

  return (
    <VehiculePageProvider.Provider
      value={{
        openAddVehicule,
        setOpenAddVehicule,
        editVehicule,
        setEditVehicule,
        showVehicule,
        setShowVehicule,
        deleteVehicule,
        setDeleteVehicule,
        vehiculeId,
        setVehiculeId,
        deletevehiculeId,
        setDeleteVehiculeId,
        editvehiculeId,
        setEditVehiculeId,
        clickedvehicule,
        setclickedVehicule,
        searchvehicule,
        setsearchVehicule,
        uploadvehicule,
        setuploadVehicule
      }}
    >
      {children}
    </VehiculePageProvider.Provider>
  );
}

export function useVehiculePage() {
  return useContext(VehiculePageProvider);
}
