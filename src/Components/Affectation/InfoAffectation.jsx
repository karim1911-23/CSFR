import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { VehiculeService } from "../../Services/VehiculeService";
import { AffectationService } from "../../Services/AffectationService";
import { stylesInfoAffectation } from "../../utils/Styles";
import { useToast } from "../../Contexts/ToastContext";

export default function InfoAffectation() {
  const [vehiculeInfo, setVehiculeInfo] = useState(null);
  const [collaborateurInfo, setCollaborateurInfo] = useState(null);
  const [date, setdate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [idcoll, setidcoll] = useState(false);

  const {
    passation,
    setPassation,
    maintenance,
    setmaintenance,
    decharge,
    setdecharge,
    idVehicule,
    passationdetails,
    setpassationdetails,
    setmatriculeA,
    settypeVehicule,
    setdataCollab,
    clicked,
  } = useAffectation();

  const { showHideToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const resV = await VehiculeService.getById(idVehicule);
        setVehiculeInfo(resV);
        settypeVehicule(resV.type.type);
        setmatriculeA(resV.matricule);

        const resC = await AffectationService.getByVId(idVehicule);

        console.log("resC", resC);

        if (resC && resC.active) {
          setdate(resC.dateAffectation);
          setdataCollab(resC.collaborateur);
          setCollaborateurInfo(resC.collaborateur);
          setidcoll(true);
        } else {
          // Le véhicule est libre, pas d'affectation active
          setCollaborateurInfo(null);
          setdataCollab(null);
          setidcoll(false);
        }

        setLoading(false);
      } catch (err) {
        setError("Erreur lors du chargement des données");
        setLoading(false);
        console.error(err);
      }
    };

    if (idVehicule) {
      fetchData();
    }
  }, [idVehicule, clicked]);

  // Gestion des actions des boutons
  const handlePassation = () => {
    console.log("Passation déclenchée");
    // Implémentez votre logique API ici
    setPassation(!passation);
  };

  const handleDecharge = () => {
    if (!collaborateurInfo) {
      showHideToast(
        "Aucune collabolateur associe pour effectuer le decharge",
        "error"
      );
      return;
    }
    console.log("Décharge déclenchée");
    setdecharge(!decharge);
    // Implémentez votre logique API ici
  };

  const handleMaintenance = () => {
    console.log("Maintenance déclenchée");
    setmaintenance(!maintenance);
    // Implémentez votre logique API ici
  };
  /* 
  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <p>Chargement en cours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          <p>{error}</p>
        </div>
      </div>
    );
  } */

  return (
    <div style={stylesInfoAffectation.container}>
      <div style={stylesInfoAffectation.header}>
        <h2 style={stylesInfoAffectation.title}>Informations d'affectation</h2>
        <button
          onClick={() => {
            setpassationdetails(!passationdetails);
          }}
          style={{
            ...stylesInfoAffectation.button,
            backgroundColor: "#27455C",
            color: "white",
            width: "220px",
            display: idcoll ? "flex" : "none",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px", // espace entre texte et icône
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cadre */}
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="2"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Flèche vers le haut */}
            <path
              d="M12 16V8M8 12L12 8L16 12"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Plus d'informations
        </button>
      </div>

      <div style={stylesInfoAffectation.content}>
        {/* Carte Véhicule */}
        <div style={stylesInfoAffectation.card}>
          <h3 style={stylesInfoAffectation.cardTitle}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 18H19C20.1046 18 21 17.1046 21 16V12C21 11.4477 20.5523 11 20 11H19M5 18H4C2.89543 18 2 17.1046 2 16V12C2 11.4477 2.44772 11 3 11H4M19 11V8C19 6.89543 18.1046 6 17 6H5M4 11V8C4 6.89543 4.89543 6 6 6H5M19 11H5M8 14H10M14 14H16M8 18V15M16 18V15"
                stroke="#3182ce"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Véhicule
          </h3>

          {vehiculeInfo ? (
            <div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>
                  Immatriculation:
                </span>
                <span style={stylesInfoAffectation.infoValue}>
                  {vehiculeInfo.matricule || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Modèle:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {vehiculeInfo.modele.modele || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Marque:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {vehiculeInfo.marque.marque || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>
                  Type:
                </span>
                <span style={stylesInfoAffectation.infoValue}>
                  {vehiculeInfo.type.type || "N/A"}
                </span>
              </div>
              {/* <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Kilométrage:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {vehiculeInfo.kilometrage
                    ? `${vehiculeInfo.kilometrage} km`
                    : "N/A"}
                </span>
              </div> */}
            </div>
          ) : (
            <p>Aucune information véhicule disponible</p>
          )}
        </div>

        {/* Carte Collaborateur */}
        <div style={stylesInfoAffectation.card}>
          <h3 style={stylesInfoAffectation.cardTitle}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                stroke="#3182ce"
                strokeWidth="2"
              />
              <path
                d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
                stroke="#3182ce"
                strokeWidth="2"
              />
            </svg>
            Collaborateur
          </h3>

          {collaborateurInfo ? (
            <div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Nom:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {collaborateurInfo.nom || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Prénom:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {collaborateurInfo.prenom || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Poste:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {collaborateurInfo.poste.poste || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>Service:</span>
                <span style={stylesInfoAffectation.infoValue}>
                  {collaborateurInfo.service.service || "N/A"}
                </span>
              </div>
              <div style={stylesInfoAffectation.infoItem}>
                <span style={stylesInfoAffectation.infoLabel}>
                  Date affectation:
                </span>
                <span style={stylesInfoAffectation.infoValue}>
                  {date || "N/A"}
                </span>
              </div>
            </div>
          ) : (
            <p>Aucune information collaborateur disponible</p>
          )}
        </div>
      </div>

      {/* Boutons d'action */}
      <div style={stylesInfoAffectation.buttonGroup}>
        <button
          style={{
            ...stylesInfoAffectation.button,
            ...stylesInfoAffectation.passationButton,
            cursor: idVehicule ? "pointer" : "not-allowed",
          }}
          onClick={handlePassation}
          disabled={!idVehicule}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Passation
        </button>

        <button
          style={{
            ...stylesInfoAffectation.button,
            ...stylesInfoAffectation.dechargeButton,
            cursor: idVehicule ? "pointer" : "not-allowed",
          }}
          onClick={handleDecharge}
          disabled={!idVehicule}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 7L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 7M10 11V17M14 11V17M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7M4 7H20"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Décharge
        </button>

        <button
          style={{
            ...stylesInfoAffectation.button,
            ...stylesInfoAffectation.maintenanceButton,
            cursor: idVehicule ? "pointer" : "not-allowed",
          }}
          onClick={handleMaintenance}
          disabled={!idVehicule}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 10L12 12M12 12L10 14M12 12L14 14M12 12L10 10M19 13C19 15.9134 17.3304 18.4504 14.9172 19.8034C14.6548 19.9352 14.5236 20.0011 14.393 20.0183C14.2729 20.0341 14.1519 20.0213 14.0377 19.9809C13.9126 19.9366 13.7911 19.8457 13.5482 19.664L10.5 17.5C8.5 16 6.5 14 5 12L2.33597 10.4518C2.15426 10.2089 2.06341 10.0874 2.01911 9.96226C1.97868 9.84812 1.96586 9.72708 1.98168 9.60698C1.99893 9.47638 2.06477 9.34524 2.19646 9.08284C3.54955 6.66964 6.08658 5 9 5C10.2081 5 11.3645 5.26392 12.4179 5.73978C12.6492 5.8477 12.7649 5.90166 12.8386 5.99016C12.9043 6.0691 12.9425 6.16532 12.9475 6.26621C12.9531 6.3816 12.906 6.51794 12.8119 6.79061L12 9"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Maintenance
        </button>
      </div>
    </div>
  );
}
