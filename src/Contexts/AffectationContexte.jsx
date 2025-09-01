import { createContext, useContext, useState } from "react";

const AffectationProvider = createContext();

export default function AffectationContexte({ children }) {
  const [passation, setPassation] = useState(false);
  const [decharge, setdecharge] = useState(false);
  const [maintenance, setmaintenance] = useState(false);
  const [openmodalAffectation, setopenmodalAffectation] = useState(false);
  const [openModalpassation, setopenModalPassation] = useState(false);
  const [openModaldecharge, setopenModaldecharge] = useState(false);
  const [openModalmaintenance, setopenModalmaintenance] = useState(false);
  const [idVehicule, setidVehicule] = useState();
  const [matriculeA, setmatriculeA] = useState("");
  const [passationdetails, setpassationdetails] = useState(false);
  const [passationdetailsID, setpassationdetailsID] = useState();
  const [etatpassationdetails, setetatpassationdetails] = useState(false);
  const [etatpassationdetailsID, setetatpassationdetailsID] = useState();
  const [dechargedetailsID, setdechargedetailsID] = useState();
  const [etatdechargedetails, setetatdechargedetails] = useState(false);
  const [etatdechargedetailsID, setetatdechargedetailsID] = useState();
  const [maintenancedetailsID, setmaintenancedetailsID] = useState();
  const [etatmaintenancedetails, setetatmaintenancedetails] = useState(false);
  const [etatmaintenancedetailsID, setetatmaintenancedetailsID] = useState();
  const [typeVehicule, settypeVehicule] = useState("");
  const [dataCollab, setdataCollab] = useState({});
  const [clicked, setclicked] = useState(0);

  //!!Passation
  const [attributs, setAttributs] = useState({
    carteGrise: false,
    assurance: false,
    visiteTechnique: false,
    vignette: false,
    carnetCirculationTaxeTonnage: false,
    carnetTachygraphe: false,
    extincteurs: false,
    triangleDePanne: false,
    cricCleRoue: false,
    manivelle: false,
    pneuDeSecours: false,
    posteRadio: false,
    gps: false,

    // Véhicule léger (moto)
    casque: false,
    retroviseurAccessoire: false,
    deuxBatteriesRechargeables: false,
    deuxChargeurs: false,
    malletteAR: false,

    // Constatation commune
    aucuneFissureDesVitres: false,
    etatDeLaCabine: false,
    etatDeLaCaisse: false,
    etatDesPneus: false,
    etatDesBatteries: false,
    etatDesRetroviseurs: false,
    signalesClignotants: false,
    feuxArriereFeuxDeStop: false,
    etatMoteur: false,
    parChocAvantEtArriere: false,
    serruresEtVerrouillage: false,
    fonctionnementDesVitres: false,
    cableDeSellage: false,
    etatDhabillage: false,
    flexibleDeGonflage: false,

    // Véhicule léger spécifique
    etatDeSiege: false,
    etatDeCalandre: false,
    etatDeCaisson: false,
    fonctionnementDesFreins: false,
    lampes: false,

    // Images et commentaires
    img1: "",
    img2: "",
    img3: "",
    img4: "",
    img5: "",
    img6: "",
    img7: "",
    img8: "",
    img9: "",
    img10: "",
    commentaire: "",
    fonction: "",
    machine: "",
    affectation: "",
    ville: "",
  });

  return (
    <AffectationProvider.Provider
      value={{
        passation,
        setPassation,
        maintenance,
        setmaintenance,
        decharge,
        setdecharge,
        idVehicule,
        setidVehicule,
        matriculeA,
        setmatriculeA,
        passationdetails,
        setpassationdetails,
        passationdetailsID,
        setpassationdetailsID,
        typeVehicule,
        settypeVehicule,
        dataCollab,
        setdataCollab,
        openmodalAffectation,
        setopenmodalAffectation,
        openModalpassation,
        setopenModalPassation,
        openModaldecharge,
        setopenModaldecharge,
        openModalmaintenance,
        setopenModalmaintenance,
        etatpassationdetails,
        setetatpassationdetails,
        etatpassationdetailsID,
        setetatpassationdetailsID,
        attributs,
        setAttributs,
        clicked,
        setclicked,
        dechargedetailsID,
        setdechargedetailsID,
        etatdechargedetails,
        setetatdechargedetails,
        etatdechargedetailsID,
        setetatdechargedetailsID,
        maintenancedetailsID,
        setmaintenancedetailsID,
        etatmaintenancedetails,
        setetatmaintenancedetails,
        etatmaintenancedetailsID,
        setetatmaintenancedetailsID,
      }}
    >
      {children}
    </AffectationProvider.Provider>
  );
}

export function useAffectation() {
  return useContext(AffectationProvider);
}
