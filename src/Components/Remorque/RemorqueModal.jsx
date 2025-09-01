import React from "react";
import { Modal } from "@mui/material";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import EditRemorque from "./EditRemorque";
import ShowRemorque from "./ShowRemorque";
import DeleteRemorque from "./DeleteRemorque";

export default function RemorqueModal() {
  const {
    showRemorque,
    setShowRemorque,
    deleteRemorque,
    setDeleteRemorque,
    editRemorque,
    setEditRemorque,
  } = useRemorque();

  return (
    <div>
      <Modal open={deleteRemorque} onClose={() => setDeleteRemorque(false)}>
        <DeleteRemorque />
      </Modal>
      <Modal open={showRemorque} onClose={() => setShowRemorque(false)}>
        <ShowRemorque />
      </Modal>
      <Modal open={editRemorque} onClose={() => setEditRemorque(false)}>
        <EditRemorque />
      </Modal>
    </div>
  );
}
