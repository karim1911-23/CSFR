import { Modal } from "@mui/material";
import React from "react";
import NewPoste from "../Poste/NewPoste";
import EditPoste from "../Poste/EditPoste";
import DeletePoste from "../Poste/DeletePoste";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import NewCategorie from "../Categorie/NewCategorie";
import EditCategorie from "../Categorie/EditCategorie";
import DeleteCategorie from "../Categorie/DeleteCategorie";

export default function CategorieModal() {
  const {
    openNewCategorie,
    setopenNewCategorie,
    openEditCategorie,
    setopenEditCategorie,
    openDeleteCategorie,
    setopenDeleteCategorie,
  } = useCollaborateur();
  return (
    <div>
      <Modal open={openNewCategorie} onClose={() => setopenNewCategorie(!openNewCategorie)}>
        <div>
          <NewCategorie />
        </div>
      </Modal>
      <Modal
        open={openEditCategorie}
        onClose={() => setopenEditCategorie(!openEditCategorie)}
      >
        <div>
          <EditCategorie />
        </div>
      </Modal>
      <Modal
        open={openDeleteCategorie}
        onClose={() => setopenDeleteCategorie(!openDeleteCategorie)}
      >
        <div>
          <DeleteCategorie />
        </div>
      </Modal>
    </div>
  );
}
