import React from "react";
import MarqueModal from "./Modal/MarqueModal";
import ModeleModal from "./Modal/ModeleModal";
import TypeModal from "./Modal/TypeModal";
import TonnageModal from "./Modal/TonnageModal";
import EnergieModal from "./Modal/EnergieModal";
import ProprieteCarteGriseModal from "./Modal/ProprieteCarteGriseModal";
import LieuArretModal from "./Modal/LieuArretModal";

export default function VehiculeModals() {
  return (
    <div>
      <MarqueModal />
      <ModeleModal />
      <TypeModal />
      <TonnageModal />
      <EnergieModal />
      <ProprieteCarteGriseModal />
      <LieuArretModal />
    </div>
  );
}