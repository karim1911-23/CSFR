import React from "react";
import { stylesInfoAffectation } from "../../utils/Styles";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { Modal } from "@mui/material";
import EtatPassation from "./EtatPassation";

const ModalAffectation = () => {
  const {
    openmodalAffectation,
    setopenmodalAffectation,
    openModalpassation,
    setopenModalPassation,
    openModaldecharge,
    setopenModaldecharge,
    openModalmaintenance,
    setopenModalmaintenance,
  } = useAffectation();

  const handleClose = () => {
    setopenmodalAffectation(false);
  };

  return (
    <>
      <div style={styles.modalOverlay}>
        <div style={styles.modalContainer}>
          {/* Header avec titre et bouton de fermeture */}
          <div style={styles.modalHeader}>
            <h3 style={styles.modalTitle}>Actions</h3>
            <button style={styles.closeButton} onClick={handleClose}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Boutons d'actions */}
          <div style={styles.buttonGroup}>
            <button
              style={{
                ...styles.button,
                ...stylesInfoAffectation.passationButton,
              }}
              onClick={() => {
                setopenModalPassation(true); // ouvre modal EtatPassation
                setopenmodalAffectation(false); // ferme modal principal
              }}
            >
              <div style={styles.buttonContent}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" />
                </svg>
                <span>Passation</span>
              </div>
            </button>

            <button
              style={{
                ...styles.button,
                ...stylesInfoAffectation.dechargeButton,
              }}
              onClick={() => {
                setopenModaldecharge(true);
                setopenmodalAffectation(false); // ferme modal principal
              }}
            >
              <div style={styles.buttonContent}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M19 7L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 7M10 11V17M14 11V17M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7M4 7H20" />
                </svg>
                <span>Décharge</span>
              </div>
            </button>

            <button
              style={{
                ...styles.button,
                ...stylesInfoAffectation.maintenanceButton,
              }}
              onClick={() => {
                setopenModalmaintenance(true);
                setopenmodalAffectation(false); // ferme modal principal
              }}
            >
              <div style={styles.buttonContent}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M14 10L12 12M12 12L10 14M12 12L14 14M12 12L10 10M19 13C19 15.9134 17.3304 18.4504 14.9172 19.8034C14.6548 19.9352 14.5236 20.0011 14.393 20.0183C14.2729 20.0341 14.1519 20.0213 14.0377 19.9809C13.9126 19.9366 13.7911 19.8457 13.5482 19.664L10.5 17.5C8.5 16 6.5 14 5 12L2.33597 10.4518C2.15426 10.2089 2.06341 10.0874 2.01911 9.96226C1.97868 9.84812 1.96586 9.72708 1.98168 9.60698C1.99893 9.47638 2.06477 9.34524 2.19646 9.08284C3.54955 6.66964 6.08658 5 9 5C10.2081 5 11.3645 5.26392 12.4179 5.73978C12.6492 5.8477 12.7649 5.90166 12.8386 5.99016C12.9043 6.0691 12.9425 6.16532 12.9475 6.26621C12.9531 6.3816 12.906 6.51794 12.8119 6.79061L12 9" />
                </svg>
                <span>Maintenance</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// Styles améliorés
const styles = {
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    backdropFilter: "blur(3px)",
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    width: "280px",
    position: "relative",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    border: "1px solid rgba(0, 0, 0, 0.05)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  modalTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
  },
  closeButton: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "5px",
    borderRadius: "50%",
    transition: "all 0.2s",
    color: "#666",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    ":hover": {
      color: "#333",
      backgroundColor: "rgba(0, 0, 0, 0.05)",
    },
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  button: {
    padding: "12px 16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s ease",
    display: "flex",
    justifyContent: "flex-start",
    ":hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    },
  },
  buttonContent: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "white",
  },
};

export default ModalAffectation;
