import { createContext, useContext, useState } from "react";

const VehiculeProvider = createContext();

export default function VehiculeContext({ children }) {
  const [openModalMenu, setopenModalMenu] = useState(false);
  
  // États pour Marque
  const [openNewMarque, setopenNewMarque] = useState(false);
  const [openEditMarque, setopenEditMarque] = useState(false);
  const [openDeleteMarque, setopenDeleteMarque] = useState(false);
  const [idEditMarque, setidEditMarque] = useState();
  const [idDeleteMarque, setidDeleteMarque] = useState();
  
  // États pour Modele
  const [openNewModele, setopenNewModele] = useState(false);
  const [openEditModele, setopenEditModele] = useState(false);
  const [openDeleteModele, setopenDeleteModele] = useState(false);
  const [idEditModele, setidEditModele] = useState();
  const [idDeleteModele, setidDeleteModele] = useState();
  
  // États pour Type
  const [openNewType, setopenNewType] = useState(false);
  const [openEditType, setopenEditType] = useState(false);
  const [openDeleteType, setopenDeleteType] = useState(false);
  const [idEditType, setidEditType] = useState();
  const [idDeleteType, setidDeleteType] = useState();
  
  // États pour Tonnage
  const [openNewTonnage, setopenNewTonnage] = useState(false);
  const [openEditTonnage, setopenEditTonnage] = useState(false);
  const [openDeleteTonnage, setopenDeleteTonnage] = useState(false);
  const [idEditTonnage, setidEditTonnage] = useState();
  const [idDeleteTonnage, setidDeleteTonnage] = useState();
  
  // États pour Energie
  const [openNewEnergie, setopenNewEnergie] = useState(false);
  const [openEditEnergie, setopenEditEnergie] = useState(false);
  const [openDeleteEnergie, setopenDeleteEnergie] = useState(false);
  const [idEditEnergie, setidEditEnergie] = useState();
  const [idDeleteEnergie, setidDeleteEnergie] = useState();
  
  // États pour ProprieteCarteGrise
  const [openNewProprieteCarteGrise, setopenNewProprieteCarteGrise] = useState(false);
  const [openEditProprieteCarteGrise, setopenEditProprieteCarteGrise] = useState(false);
  const [openDeleteProprieteCarteGrise, setopenDeleteProprieteCarteGrise] = useState(false);
  const [idEditProprieteCarteGrise, setidEditProprieteCarteGrise] = useState();
  const [idDeleteProprieteCarteGrise, setidDeleteProprieteCarteGrise] = useState();
  
  // États pour LieuArret
  const [openNewLieuArret, setopenNewLieuArret] = useState(false);
  const [openEditLieuArret, setopenEditLieuArret] = useState(false);
  const [openDeleteLieuArret, setopenDeleteLieuArret] = useState(false);
  const [idEditLieuArret, setidEditLieuArret] = useState();
  const [idDeleteLieuArret, setidDeleteLieuArret] = useState();
  
  // État pour le compteur de clics (pour forcer le rafraîchissement des données)
  const [clicked, setclicked] = useState(0);

  return (
    <VehiculeProvider.Provider
      value={{
        openModalMenu,
        setopenModalMenu,
        
        // Valeurs pour Marque
        openNewMarque,
        setopenNewMarque,
        openEditMarque,
        setopenEditMarque,
        openDeleteMarque,
        setopenDeleteMarque,
        idEditMarque,
        setidEditMarque,
        idDeleteMarque,
        setidDeleteMarque,
        
        // Valeurs pour Modele
        openNewModele,
        setopenNewModele,
        openEditModele,
        setopenEditModele,
        openDeleteModele,
        setopenDeleteModele,
        idEditModele,
        setidEditModele,
        idDeleteModele,
        setidDeleteModele,
        
        // Valeurs pour Type
        openNewType,
        setopenNewType,
        openEditType,
        setopenEditType,
        openDeleteType,
        setopenDeleteType,
        idEditType,
        setidEditType,
        idDeleteType,
        setidDeleteType,
        
        // Valeurs pour Tonnage
        openNewTonnage,
        setopenNewTonnage,
        openEditTonnage,
        setopenEditTonnage,
        openDeleteTonnage,
        setopenDeleteTonnage,
        idEditTonnage,
        setidEditTonnage,
        idDeleteTonnage,
        setidDeleteTonnage,
        
        // Valeurs pour Energie
        openNewEnergie,
        setopenNewEnergie,
        openEditEnergie,
        setopenEditEnergie,
        openDeleteEnergie,
        setopenDeleteEnergie,
        idEditEnergie,
        setidEditEnergie,
        idDeleteEnergie,
        setidDeleteEnergie,
        
        // Valeurs pour ProprieteCarteGrise
        openNewProprieteCarteGrise,
        setopenNewProprieteCarteGrise,
        openEditProprieteCarteGrise,
        setopenEditProprieteCarteGrise,
        openDeleteProprieteCarteGrise,
        setopenDeleteProprieteCarteGrise,
        idEditProprieteCarteGrise,
        setidEditProprieteCarteGrise,
        idDeleteProprieteCarteGrise,
        setidDeleteProprieteCarteGrise,
        
        // Valeurs pour LieuArret
        openNewLieuArret,
        setopenNewLieuArret,
        openEditLieuArret,
        setopenEditLieuArret,
        openDeleteLieuArret,
        setopenDeleteLieuArret,
        idEditLieuArret,
        setidEditLieuArret,
        idDeleteLieuArret,
        setidDeleteLieuArret,
        
        // Valeur pour le compteur de clics
        clicked,
        setclicked,
      }}
    >
      {children}
    </VehiculeProvider.Provider>
  );
}

export function useVehicule() {
  return useContext(VehiculeProvider);
}