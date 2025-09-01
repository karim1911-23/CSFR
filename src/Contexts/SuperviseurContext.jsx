import { createContext, useContext, useState } from "react";

const SuperviseurProvider = createContext();
export default function SuperviseurContext({ children }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [showSuperviseur, setshowSuperviseur] = useState(false);
  const [editSuperviseur, seteditSuperviseur] = useState(false);
  const [deleteSuperviseur, setdeleteSuperviseur] = useState(false);
  const [editSuperviseurId, seteditSuperviseurId] = useState();
  const [showSuperviseurId, setshowSuperviseurId] = useState();
  const [deleteSuperviseurId, setdeleteSuperviseurId] = useState();
  const [clicked, setClicked] = useState(0);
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
        clicked,
        setClicked,
      }}
    >
      {children}
    </SuperviseurProvider.Provider>
  );
}

export function useSuperviseur() {
  return useContext(SuperviseurProvider);
}
