import React from "react";
import PosteModale from "./Modal/PosteModale";
import SiteModal from "./Modal/SiteModal";
import DepartementModal from "./Modal/DepartementModal";
import ActiviteModal from "./Modal/ActiviteModal";
import CategorieModal from "./Modal/CategorieModal";
import ServiceModal from "./Modal/ServiceModal";

export default function CollaborateurModals() {
  return (
    <div>
      <PosteModale />
      <SiteModal />
      <DepartementModal />
      <ActiviteModal/>
      <CategorieModal/>
      <ServiceModal/>
    </div>
  );
}
