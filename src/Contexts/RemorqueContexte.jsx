// CONTEXT REMORQUE CONTEXT
import { createContext, useContext, useState } from "react";

const RemorqueProvider = createContext();

export default function RemorqueContexte({ children }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [showRemorque, setShowRemorque] = useState(false);
  const [deleteRemorque, setDeleteRemorque] = useState(false);
  const [editRemorque, setEditRemorque] = useState(false);
  const [editRemorqueId, setEditRemorqueId] = useState();
  const [showRemorqueId, setShowRemorqueId] = useState();
  const [deleteRemorqueId, setDeleteRemorqueId] = useState();
  const [clickedRemorque, setclickedRemorque] = useState(0);
  const [searchRemorque, setsearchRemorque] = useState();
  const [remorque, setremorque] = useState(false);


  return (
    <RemorqueProvider.Provider
      value={{
        openAdd,
        setOpenAdd,
        showRemorque,
        setShowRemorque,
        deleteRemorque,
        setDeleteRemorque,
        editRemorque,
        setEditRemorque,
        editRemorqueId,
        setEditRemorqueId,
        showRemorqueId,
        setShowRemorqueId,
        deleteRemorqueId,
        setDeleteRemorqueId,
        clickedRemorque,
        setclickedRemorque,
        searchRemorque,
        setsearchRemorque,
        remorque,
        setremorque,
      }}
    >
      {children}
    </RemorqueProvider.Provider>
  );
}

export function useRemorque() {
  return useContext(RemorqueProvider);
}
