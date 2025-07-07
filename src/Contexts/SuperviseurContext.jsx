import { createContext, useContext, useState } from "react";

const SuperviseurProvider = createContext();
export default function SuperviseurContext({ children }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [showSuperviseur, setshowSuperviseur] = useState(false);
  const [showSuperviseurId, setshowSuperviseurId] = useState();
  const [editSuperviseur, seteditSuperviseur] = useState(false);
  const [editSuperviseurId, seteditSuperviseurId] = useState();
  const [deleteSuperviseur, setdeleteSuperviseur] = useState(false);
  const [deleteSuperviseurId, setdeleteSuperviseurId] = useState();
  return (
    <SuperviseurProvider.Provider
      value={{
        openAdd,
        setOpenAdd,
        showSuperviseur,
        showSuperviseurId,
        setdeleteSuperviseur,
        setdeleteSuperviseurId,
        seteditSuperviseur,
        seteditSuperviseurId,
        setshowSuperviseur,
        setshowSuperviseurId,
        editSuperviseur,
        editSuperviseurId,
        deleteSuperviseur,
        deleteSuperviseurId,
      }}
    >
      {children}
    </SuperviseurProvider.Provider>
  );
}

export function useSuperviseur() {
  return useContext(SuperviseurProvider);
}
