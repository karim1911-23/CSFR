import React, { useEffect } from "react";
import Header from "../Components/Affectation/Header";
import InfoAffectation from "../Components/Affectation/InfoAffectation";
import { useAffectation } from "../Contexts/AffectationContexte";
import { Modal } from "@mui/material";
import Passation from "../Components/Affectation/Passation";
import Decharge from "../Components/Affectation/Decharge";
import Maintenance from "../Components/Affectation/Maintenance";
import PassationDetails from "../Components/Affectation/DetailsPassation";
import ModalAffectation from "../Components/Affectation/ModalAffectation";
import EtatPassation from "../Components/Affectation/EtatPassation";
import DetailsEtatPassation from "../Components/Affectation/DetailsEtatPassation";
import EtatDecharge from "../Components/Affectation/EtatDecharge";
import EtatMaintenance from "../Components/Affectation/EtatMaintenance";
import DetailsPassation from "../Components/Affectation/DetailsPassation";
import DetailsEtatMaintenance from "../Components/Affectation/DetailsEtatMaintenance";
import DetailsEtatDecharge from "../Components/Affectation/DetailsEtatDecharge";

export default function Affectation() {
  const {
    passation,
    setPassation,
    maintenance,
    setmaintenance,
    decharge,
    setdecharge,
    passationdetails,
    setpassationdetails,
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
    etatmaintenancedetails,
    setetatmaintenancedetails,
    etatdechargedetails,
    setetatdechargedetails,
  } = useAffectation();

  useEffect(() => {
    console.log("openModaldecharge state:", openModaldecharge);
    console.log("openModalmaintenance state:", openModalmaintenance);
  }, [openModaldecharge, openModalmaintenance]);

  return (
    <div style={{ width: "100%" }}>
      <div>
        <Modal open={passation} onClose={() => setPassation(!passation)}>
          <Passation />
        </Modal>
        <Modal open={decharge} onClose={() => setdecharge(!decharge)}>
          <Decharge />
        </Modal>
        <Modal open={maintenance} onClose={() => setmaintenance(!maintenance)}>
          <Maintenance />
        </Modal>
        <Modal
          open={openModalpassation}
          onClose={() => setopenModalPassation(false)}
        >
          <EtatPassation />
        </Modal>
        <Modal
          open={openModaldecharge}
          onClose={() => setopenModaldecharge(false)}
        >
          <EtatDecharge />
        </Modal>
        <Modal
          open={etatmaintenancedetails}
          onClose={() => setetatmaintenancedetails(false)}
        >
          <DetailsEtatMaintenance />
        </Modal>
        <Modal
          open={openModalmaintenance}
          onClose={() => setopenModalmaintenance(false)}
        >
          <EtatMaintenance />
        </Modal>
        <Modal
          open={etatpassationdetails}
          onClose={() => setetatpassationdetails(false)}
        >
          <DetailsEtatPassation />
        </Modal>
        <Modal
          open={etatdechargedetails}
          onClose={() => setetatdechargedetails(false)}
        >
          <DetailsEtatDecharge />
        </Modal>
        <Modal
          open={passationdetails}
          onClose={() => setpassationdetails(!passationdetails)}
        >
          <DetailsPassation />
        </Modal>
        <Modal
          open={openmodalAffectation}
          onClose={() => setopenmodalAffectation(!openmodalAffectation)}
        >
          <ModalAffectation />
        </Modal>
      </div>
      <Header />
      <InfoAffectation />
    </div>
  );
}
