import React from "react";
import FiltreNotification from "../Components/Notification/FiltreNotification";
import NotificationPage from "../Components/Notification/NotificationPage";
import { useNotification } from "../Contexts/NotificationContexte";
import { Modal } from "@mui/material";
import ShowNotification from "../Components/Notification/ShowNotification";

export default function Notification() {
  const { show, setShow } = useNotification();
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Modal open={show} onClose={() => setShow(false)}>
        <ShowNotification />
      </Modal>
      <div style={{ width: "95%", marginTop: "10px", margin: "0 auto" }}>
        <FiltreNotification />
        <NotificationPage />
      </div>
    </div>
  );
}
