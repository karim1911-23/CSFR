import React, { useState, useEffect } from "react";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { AffectationService } from "../../Services/AffectationService";
import { useToast } from "../../Contexts/ToastContext";
import axios from "axios";

const DetailsEtatMaintenance = () => {
  const [maintenanceData, setMaintenanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {
    idVehicule,
    etatmaintenancedetails,
    setetatmaintenancedetails,
    etatmaintenancedetailsID,
    setetatmaintenancedetailsID,
    setopenModalmaintenance,
  } = useAffectation();
  const { showHideToast } = useToast();

  function onClose() {
    setetatmaintenancedetails(false);
    setopenModalmaintenance(true);
  }

  useEffect(() => {
    const fetchMaintenanceDetails = async () => {
      try {
        const response = await AffectationService.getById(
          etatmaintenancedetailsID
        );
        setMaintenanceData(response);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMaintenanceDetails();
  }, [etatmaintenancedetailsID]);

  const renderBooleanValue = (value) => (
    <span
      style={{
        backgroundColor: value ? "#4CAF50" : "#F44336",
        color: "white",
        padding: "3px 8px",
        borderRadius: "4px",
        fontWeight: "bold",
        fontSize: "0.9em",
      }}
    >
      {value ? "Oui" : "Non"}
    </span>
  );

  const handleDownload = async (imageUrl, imageLabel) => {
    const filename = imageUrl.split("/").pop();
    try {
      const response = await axios.get(
        process.env.REACT_APP_API_URL +
          `api/adminuser/files/download/${filename}`,
        {
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Erreur lors du téléchargement :", error);
    }
  };

  const images = [
    maintenanceData?.maintenance?.img1,
    maintenanceData?.maintenance?.img2,
    maintenanceData?.maintenance?.img3,
    maintenanceData?.maintenance?.img4,
    maintenanceData?.maintenance?.img5,
    maintenanceData?.maintenance?.img6,
    maintenanceData?.maintenance?.img7,
    maintenanceData?.maintenance?.img8,
    maintenanceData?.maintenance?.img9,
    maintenanceData?.maintenance?.img10,
  ].filter((img) => img !== null);

  if (loading) return <div style={styles.loading}>Chargement en cours...</div>;
  if (error) return <div style={styles.error}>Erreur: {error}</div>;
  if (!maintenanceData)
    return showHideToast("Aucune donnée disponible", "info");

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>Détails de la Maintenance</h2>
        <button onClick={onClose} style={styles.closeButton}>
          x
        </button>
      </div>

      <div style={styles.contentWrapper}>
        {/* Partie gauche */}
        <div style={styles.leftPanel}>
          {/* Infos véhicule */}
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Véhicule</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Matricule:</strong>{" "}
                {maintenanceData.vehicule?.matricule}
              </div>
              <div style={styles.infoItem}>
                <strong>Mat AX:</strong> {maintenanceData.vehicule?.matAX}
              </div>
              <div style={styles.infoItem}>
                <strong>WW:</strong> {maintenanceData.vehicule?.ww}
              </div>
              <div style={styles.infoItem}>
                <strong>Numéro châssis:</strong>{" "}
                {maintenanceData.vehicule?.numeroChasse}
              </div>
              <div style={styles.infoItem}>
                <strong>DMC:</strong> {maintenanceData.vehicule?.dmc}
              </div>
              <div style={styles.infoItem}>
                <strong>Type:</strong> {maintenanceData.vehicule?.typeVehicule}
              </div>
              <div style={styles.infoItem}>
                <strong>Marque:</strong>{" "}
                {maintenanceData.vehicule?.marque?.marque}
              </div>
              <div style={styles.infoItem}>
                <strong>Modèle:</strong>{" "}
                {maintenanceData.vehicule?.modele?.modele}
              </div>
              <div style={styles.infoItem}>
                <strong>Énergie:</strong>{" "}
                {maintenanceData.vehicule?.energie?.energie}
              </div>
            </div>
          </div>

          {/* Infos collaborateur */}
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Responsable</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Nom:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.nom}
              </div>
              <div style={styles.infoItem}>
                <strong>Prénom:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.prenom}
              </div>
              <div style={styles.infoItem}>
                <strong>CIN:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.cin}
              </div>
              <div style={styles.infoItem}>
                <strong>CNSS:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.cnss}
              </div>
              {/*  <div style={styles.infoItem}>
                <strong>Date embauche:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.dateEmb}
              </div> */}
              <div style={styles.infoItem}>
                <strong>Poste:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.poste?.poste}
              </div>
              <div style={styles.infoItem}>
                <strong>Département:</strong>{" "}
                {
                  maintenanceData.maintenance.collaborateur?.departement
                    ?.departement
                }
              </div>
              <div style={styles.infoItem}>
                <strong>Service:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.service?.service}
              </div>
              <div style={styles.infoItem}>
                <strong>Site:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.site?.site}
              </div>
              <div style={styles.infoItem}>
                <strong>Catégorie:</strong>{" "}
                {
                  maintenanceData.maintenance.collaborateur?.categorie
                    ?.categorie
                }
              </div>
            </div>
          </div>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Prestatire</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Prestatire:</strong>{" "}
                {maintenanceData.maintenance.client?.nom}
              </div>
              <div style={styles.infoItem}>
                <strong>Telephone:</strong>{" "}
                {maintenanceData.maintenance.client?.telephone}
              </div>
              <div style={styles.infoItem}>
                <strong>Email:</strong>{" "}
                {maintenanceData.maintenance.client?.email}
              </div>
              <div style={styles.infoItem}>
                <strong>Ville:</strong>{" "}
                {maintenanceData.maintenance.client?.ville}
              </div>
              {/*  <div style={styles.infoItem}>
                <strong>Date embauche:</strong>{" "}
                {maintenanceData.maintenance.client?.dateEmb}
              </div> */}
              <div style={styles.infoItem}>
                <strong>Adresse:</strong>{" "}
                {maintenanceData.maintenance.client?.adresse}
              </div>
           {/*    <div style={styles.infoItem}>
                <strong>Département:</strong>{" "}
                {
                  maintenanceData.maintenance.collaborateur?.departement
                    ?.departement
                }
              </div>
              <div style={styles.infoItem}>
                <strong>Service:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.service?.service}
              </div>
              <div style={styles.infoItem}>
                <strong>Site:</strong>{" "}
                {maintenanceData.maintenance.collaborateur?.site?.site}
              </div>
              <div style={styles.infoItem}>
                <strong>Catégorie:</strong>{" "}
                {
                  maintenanceData.maintenance.collaborateur?.categorie
                    ?.categorie
                }
              </div> */}
            </div>
          </div>
        </div>

        {/* Partie centrale */}
        <div style={styles.centerPanel}>
          <div style={styles.card}>
            {/* <h3 style={styles.sectionTitle}>Date et Heure d'Affectation</h3>
            <div style={styles.dateTimeDisplay}>
              {maintenanceData.dateAffectation}{" "}
              {maintenanceData.heureDebut && `à ${maintenanceData.heureDebut}`}
            </div> */}
            <h3 style={styles.sectionTitle}>Intervention</h3>
            <div style={styles.dateTimeDisplay}>
              {maintenanceData.maintenance?.dateIntervention &&
                new Date(
                  maintenanceData.maintenance.dateIntervention
                ).toLocaleDateString()}{" "}
              {maintenanceData.maintenance?.heureIntervention &&
                `à ${maintenanceData.maintenance.heureIntervention}`}
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Kilométrage</h3>
            <div style={styles.kilometrageDisplay}>
              {maintenanceData.kilometres} km
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Lieu d'arrêt</h3>
            <div style={styles.infoBadge}>
              {maintenanceData.maintenance?.lieuArret?.lieu || "Non spécifié"}
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Commentaire</h3>
            <div style={styles.commentDisplay}>
              {maintenanceData.maintenance?.commentaire || "Aucun commentaire"}
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>État du Véhicule</h3>
            <div style={styles.attributesContainer}>
              {/* Documents */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Documents</h4>
                <div style={styles.attributeItem}>
                  <span>Carte grise:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.carteGrise)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Assurance:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.assurance)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Visite technique:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.visiteTechnique
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Vignette:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.vignette)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet circulation:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.carnetCirculationTaxeTonnage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet tachygraphe:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.carnetTachygraphe
                  )}
                </div>
              </div>

              {/* Équipements */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Équipements</h4>
                <div style={styles.attributeItem}>
                  <span>Extincteurs:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.extincteurs)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Triangle de panne:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.triangleDePanne
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Cric/Clé roue:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.cricCleRoue)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Manivelle:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.manivelle)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Pneu de secours:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.pneuDeSecours
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Poste radio:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.posteRadio)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Casque:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.casque)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Rétroviseur accessoire:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.retroviseurAccessoire
                  )}
                </div>
              </div>

              {/* État extérieur */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>État extérieur</h4>
                <div style={styles.attributeItem}>
                  <span>Aucune fissure des vitres:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.aucuneFissureDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la cabine:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDeLaCabine
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la caisse:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDeLaCaisse
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des pneus:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDesPneus
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des batteries:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDesBatteries
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des rétroviseurs:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDesRetroviseurs
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de siège:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.etatDeSiege)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de calandre:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDeCalandre
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de caisson:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDeCaisson
                  )}
                </div>
              </div>

              {/* Fonctionnalités */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Fonctionnalités</h4>
                <div style={styles.attributeItem}>
                  <span>Signales/Clignotants:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.signalesClignotants
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Feux arrière/stop:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.feuxArriereFeuxDeStop
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État moteur:</span>{" "}
                  {renderBooleanValue(maintenanceData.maintenance?.etatMoteur)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Par-choc avant/arrière:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.parChocAvantEtArriere
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Serrures/verrouillage:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.serruresEtVerrouillage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Fonctionnement vitres:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.fonctionnementDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Câble de scellage:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.cableDeSellage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État d'habillage:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.etatDhabillage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Flexible de gonflage:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.flexibleDeGonflage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Fonctionnement des freins:</span>{" "}
                  {renderBooleanValue(
                    maintenanceData.maintenance?.fonctionnementDesFreins
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partie droite - Images */}
        <div style={styles.rightPanel}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Photos de la Maintenance</h3>
            <div style={styles.imagesContainer}>
              {images.length > 0 ? (
                images.map((img, index) => (
                  <div key={index} style={styles.imageWrapper}>
                    <img
                      src={`${process.env.REACT_APP_API_URL}api/adminuser/files/image/${img}`}
                      alt={`Maintenance ${index + 1}`}
                      style={styles.image}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "placeholder-image.jpg";
                      }}
                    />
                    <button
                      onClick={() =>
                        handleDownload(
                          `${process.env.REACT_APP_API_URL}api/adminuser/files/image/${img}`,
                          `image_${index + 1}`
                        )
                      }
                      style={styles.downloadButton}
                    >
                      <i
                        className="pi pi-download"
                        style={{ marginRight: "5px" }}
                      ></i>
                      Télécharger
                    </button>
                  </div>
                ))
              ) : (
                <div style={styles.noImages}>Aucune image disponible</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Les styles restent les mêmes que dans DetailsEtatPassation
const styles = {
  container: {
    width: "95%",
    height: "95vh",
    margin: "20px auto",
    backgroundColor: "#f5f5f5",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    backgroundColor: "#2c3e50",
    color: "white",
  },
  mainTitle: {
    margin: 0,
    fontSize: "1.5rem",
  },
  closeButton: {
    color: "white",
    fontSize: "1.2rem",
  },
  contentWrapper: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
    padding: "15px",
    gap: "15px",
  },
  leftPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    overflowY: "auto",
  },
  centerPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    overflowY: "auto",
  },
  rightPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "6px",
    padding: "15px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: "15px",
    color: "#2c3e50",
    fontSize: "1.1rem",
    borderBottom: "1px solid #eee",
    paddingBottom: "8px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  infoItem: {
    marginBottom: "8px",
    fontSize: "0.9rem",
  },
  dateDisplay: {
    fontSize: "1rem",
    textAlign: "center",
    padding: "10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "4px",
  },
  kilometrageDisplay: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    textAlign: "center",
    color: "#3182ce",
    padding: "10px",
  },
  commentDisplay: {
    padding: "10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "4px",
    minHeight: "60px",
    fontSize: "0.9rem",
  },
  attributesContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
  },
  attributeGroup: {
    marginBottom: "15px",
  },
  groupTitle: {
    margin: "0 0 10px 0",
    color: "#3182ce",
    fontSize: "0.95rem",
  },
  attributeItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
    paddingBottom: "5px",
    borderBottom: "1px dotted #eee",
    fontSize: "0.85rem",
  },
  imagesContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "15px",
    overflowY: "auto",
    padding: "5px",
  },
  imageWrapper: {
    position: "relative",
    borderRadius: "4px",
    overflow: "hidden",
    border: "1px solid #ddd",
  },
  image: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
  },
  downloadButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "5px",
    backgroundColor: "#3182ce",
    color: "white",
    textDecoration: "none",
    fontSize: "0.8rem",
  },
  noImages: {
    textAlign: "center",
    color: "#666",
    padding: "20px",
    gridColumn: "1 / -1",
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    fontSize: "1.2rem",
  },
  error: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    color: "#f44336",
    fontSize: "1.2rem",
  },
  noData: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50%",
    backgroundColor: "white",
    width: "40%",
    color: "#666",
    fontSize: "1.2rem",
    position: "absolute",
    borderRadius: "10px",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  infoBadge: {
    backgroundColor: "#f0f0f0",
    padding: "8px 12px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "0.85rem",
  },
  badgeLabel: {
    fontWeight: "bold",
    color: "#555",
  },
  dateTimeDisplay: {
    fontSize: "1rem",
    textAlign: "center",
    padding: "10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "4px",
  },
};

export default DetailsEtatMaintenance;
