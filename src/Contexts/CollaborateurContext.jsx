import { createContext, useContext, useState } from "react";

const CollaborateurProvider = createContext();

export default function CollaborateurContext({ children }) {
  const [openModalMenu, setopenModalMenu] = useState(false);
  const [openNewPoste, setopenNewPoste] = useState(false);
  const [openEditPoste, setopenEditPoste] = useState(false);
  const [openDeletePoste, setopenDeletePoste] = useState(false);
  const [openNewSite, setopenNewSite] = useState(false);
  const [openEditSite, setopenEditSite] = useState(false);
  const [openDeleteSite, setopenDeleteSite] = useState(false);
  const [openNewDepartement, setopenNewDepartement] = useState(false);
  const [openEditDepartement, setopenEditDepartement] = useState(false);
  const [openDeleteDepartement, setopenDeleteDepartement] = useState(false);
  const [openNewService, setopenNewService] = useState(false);
  const [openEditService, setopenEditService] = useState(false);
  const [openDeleteService, setopenDeleteService] = useState(false);
  const [openNewCategorie, setopenNewCategorie] = useState(false);
  const [openEditCategorie, setopenEditCategorie] = useState(false);
  const [openDeleteCategorie, setopenDeleteCategorie] = useState(false);
  const [openNewActivite, setopenNewActivite] = useState(false);
  const [openEditActivite, setopenEditActivite] = useState(false);
  const [openDeleteActivite, setopenDeleteActivite] = useState(false);

  const [idEditActivite, setidEditActivite] = useState();
  const [idDeleteActivite, setidDeleteActivite] = useState();
  const [idEditCategorie, setidEditCategorie] = useState();
  const [idDeleteCategorie, setidDeleteCategorie] = useState();
  const [idEditDepartement, setidEditDepartement] = useState();
  const [idDeleteDepartement, setidDeleteDepartement] = useState();
  const [idEditPoste, setidEditPoste] = useState();
  const [idDeletePoste, setidDeletePoste] = useState();
  const [idEditService, setidEditService] = useState();
  const [idDeleteService, setidDeleteService] = useState();
  const [idEditSite, setidEditSite] = useState();
  const [idDeleteSite, setidDeleteSite] = useState();
  const [clicked, setclicked] = useState(0);

  return (
    <CollaborateurProvider.Provider
      value={{
        openModalMenu,
        setopenModalMenu,
        openNewPoste,
        setopenNewPoste,
        openEditPoste,
        setopenEditPoste,
        openDeletePoste,
        setopenDeletePoste,
        openNewSite,
        setopenNewSite,
        openEditSite,
        setopenEditSite,
        openDeleteSite,
        setopenDeleteSite,
        openNewDepartement,
        setopenNewDepartement,
        openEditDepartement,
        setopenEditDepartement,
        openDeleteDepartement,
        setopenDeleteDepartement,
        openNewService,
        setopenNewService,
        openEditService,
        setopenEditService,
        openDeleteService,
        setopenDeleteService,
        openNewCategorie,
        setopenNewCategorie,
        openEditCategorie,
        setopenEditCategorie,
        openDeleteCategorie,
        setopenDeleteCategorie,
        openNewActivite,
        setopenNewActivite,
        openEditActivite,
        setopenEditActivite,
        openDeleteActivite,
        setopenDeleteActivite,
        idEditActivite,
        setidEditActivite,
        idDeleteActivite,
        setidDeleteActivite,
        idEditCategorie,
        setidEditCategorie,
        idDeleteCategorie,
        setidDeleteCategorie,
        idEditDepartement,
        setidEditDepartement,
        idDeleteDepartement,
        setidDeleteDepartement,
        idEditPoste,
        setidEditPoste,
        idDeletePoste,
        setidDeletePoste,
        idEditService,
        setidEditService,
        idDeleteService,
        setidDeleteService,
        idEditSite,
        setidEditSite,
        idDeleteSite,
        setidDeleteSite,
        clicked,
        setclicked,
      }}
    >
      {children}
    </CollaborateurProvider.Provider>
  );
}

export function useCollaborateur() {
  return useContext(CollaborateurProvider);
}
