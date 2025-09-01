import { createContext, useContext, useState } from "react";

const CollaborateurContext = createContext();

export default function CollaborateurPageProvider({ children }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [showCollab, setShowCollab] = useState(false);
  const [deleteCollab, setDeleteCollab] = useState(false);
  const [editCollab, setEditCollab] = useState(false);

  const [editCollabId, setEditCollabId] = useState(null);
  const [showCollabId, setShowCollabId] = useState(null);
  const [deleteCollabId, setDeleteCollabId] = useState(null);
  const [clickedCollab, setclickedCollab] = useState(0);
  const [searchCollab, setsearchCollab] = useState("");
  const [uploadCollab, setuploadCollab] = useState(false);

  return (
    <CollaborateurContext.Provider
      value={{
        openAdd,
        setOpenAdd,
        showCollab,
        setShowCollab,
        deleteCollab,
        setDeleteCollab,
        editCollab,
        setEditCollab,
        editCollabId,
        setEditCollabId,
        showCollabId,
        setShowCollabId,
        deleteCollabId,
        setDeleteCollabId,
        clickedCollab,
        setclickedCollab,
        searchCollab,
        setsearchCollab,
        uploadCollab,
        setuploadCollab,
      }}
    >
      {children}
    </CollaborateurContext.Provider>
  );
}

export function useCollaborateurPage() {
  return useContext(CollaborateurContext);
}
