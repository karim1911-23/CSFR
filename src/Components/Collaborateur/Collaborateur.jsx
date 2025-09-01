import React, { useState } from "react";
import ListIcon from "@mui/icons-material/List";
import MenuCollaborateur from "./MenuCollaborateur";
import { useCollaborateur } from "../../Contexts/CollaborateurContext";
import { Modal } from "@mui/material";
import CollaborateurModals from "./CollaborateurModals";
import DescriptionIcon from "@mui/icons-material/Description";
import TableCollaborateur from "./TableCollaborateur";
import UploadModal from "./UploadModal";

export default function Collaborateur() {
  const { openModalMenu, setopenModalMenu } = useCollaborateur();
  const [openModalUpload, setopenModalUpload] = useState(false);
  return (
    <>
      {" "}
      <CollaborateurModals />
      <Modal
        open={openModalMenu}
        onClose={() => setopenModalMenu(!openModalMenu)}
      >
        <div>
          {" "}
          <MenuCollaborateur />
        </div>
      </Modal>
      <Modal
        open={openModalUpload}
        onClose={() => setopenModalUpload(!openModalUpload)}
      >
        <div>
          {" "}
          <UploadModal setopenModalUpload={setopenModalUpload} />
        </div>
      </Modal>
      <div style={{ width: "100%" }}>
        <div
          style={{
            width: "10%",
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
            position: "absolute",
            top: "-9%",
            right: 0,
          }}
        >
          <svg
            onClick={() => setopenModalUpload(true)}
            className="w-6 h-6 text-black dark:text-black cursor-pointer mr-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              d="M9 7V2.221a2 2 0 0 0-.5.365L4.586 6.5a2 2 0 0 0-.365.5H9Zm2 0V2h7a2 2 0 0 1 2 2v9.293l-2-2a1 1 0 0 0-1.414 1.414l.293.293h-6.586a1 1 0 1 0 0 2h6.586l-.293.293A1 1 0 0 0 18 16.707l2-2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9h5a2 2 0 0 0 2-2Z"
              clipRule="evenodd"
            />
          </svg>

          {/*  <DescriptionIcon
            style={{ fontSize: "30px", cursor: "pointer", color: "green" }}
          /> */}
          <ListIcon
            style={{ fontSize: "38px", cursor: "pointer" }}
            onClick={() => setopenModalMenu(!openModalMenu)}
          />
        </div>
        <div style={{ width: "100%", height: "100%" }}>
          <TableCollaborateur />
        </div>
      </div>
    </>
  );
}
