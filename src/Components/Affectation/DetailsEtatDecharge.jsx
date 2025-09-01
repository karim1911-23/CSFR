import React, { useState, useEffect } from "react";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { AffectationService } from "../../Services/AffectationService";
import { useToast } from "../../Contexts/ToastContext";
import axios from "axios";

const DetailsEtatDecharge = () => {
  const [dechargeData, setDechargeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {
    idVehicule,
    etatdechargedetails,
    setetatdechargedetails,
    etatdechargedetailsID,
    setetatdechargedetailsID,
    setopenModaldecharge,
  } = useAffectation();
  const { showHideToast } = useToast();

  function onClose() {
    setetatdechargedetails(false);
    setopenModaldecharge(true);
  }

  useEffect(() => {
    const fetchDechargeDetails = async () => {
      try {
        const response = await AffectationService.getById(
          etatdechargedetailsID
        );
        setDechargeData(response);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchDechargeDetails();
  }, [etatdechargedetailsID]);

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
    dechargeData?.decharge?.img1,
    dechargeData?.decharge?.img2,
    dechargeData?.decharge?.img3,
    dechargeData?.decharge?.img4,
    dechargeData?.decharge?.img5,
    dechargeData?.decharge?.img6,
    dechargeData?.decharge?.img7,
    dechargeData?.decharge?.img8,
    dechargeData?.decharge?.img9,
    dechargeData?.decharge?.img10,
  ].filter((img) => img !== null);

  if (loading) return <div style={styles.loading}>Chargement en cours...</div>;
  if (error) return <div style={styles.error}>Erreur: {error}</div>;
  if (!dechargeData) return showHideToast("Aucune donnée disponible", "info");

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>Détails de la Décharge</h2>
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
                <strong>Matricule:</strong> {dechargeData.vehicule?.matricule}
              </div>
              <div style={styles.infoItem}>
                <strong>Mat AX:</strong> {dechargeData.vehicule?.matAX}
              </div>
              <div style={styles.infoItem}>
                <strong>WW:</strong> {dechargeData.vehicule?.ww}
              </div>
              <div style={styles.infoItem}>
                <strong>Numéro châssis:</strong>{" "}
                {dechargeData.vehicule?.numeroChasse}
              </div>
              <div style={styles.infoItem}>
                <strong>DMC:</strong> {dechargeData.vehicule?.dmc}
              </div>
              <div style={styles.infoItem}>
                <strong>Type:</strong> {dechargeData.vehicule?.typeVehicule}
              </div>
              <div style={styles.infoItem}>
                <strong>Marque:</strong> {dechargeData.vehicule?.marque?.marque}
              </div>
              <div style={styles.infoItem}>
                <strong>Modèle:</strong> {dechargeData.vehicule?.modele?.modele}
              </div>
              <div style={styles.infoItem}>
                <strong>Énergie:</strong>{" "}
                {dechargeData.vehicule?.energie?.energie}
              </div>
            </div>
          </div>

          {/* Infos collaborateur */}
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Collaborateur</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Nom:</strong> {dechargeData.collaborateur?.nom}
              </div>
              <div style={styles.infoItem}>
                <strong>Prénom:</strong> {dechargeData.collaborateur?.prenom}
              </div>
              <div style={styles.infoItem}>
                <strong>CIN:</strong> {dechargeData.collaborateur?.cin}
              </div>
              <div style={styles.infoItem}>
                <strong>CNSS:</strong> {dechargeData.collaborateur?.cnss}
              </div>
              <div style={styles.infoItem}>
                <strong>Poste:</strong>{" "}
                {dechargeData.collaborateur?.poste?.poste}
              </div>
              <div style={styles.infoItem}>
                <strong>Département:</strong>{" "}
                {dechargeData.collaborateur?.departement?.departement}
              </div>
              <div style={styles.infoItem}>
                <strong>Service:</strong>{" "}
                {dechargeData.collaborateur?.service?.service}
              </div>
              <div style={styles.infoItem}>
                <strong>Site:</strong> {dechargeData.collaborateur?.site?.site}
              </div>
              <div style={styles.infoItem}>
                <strong>Catégorie:</strong>{" "}
                {dechargeData.collaborateur?.categorie?.categorie}
              </div>
            </div>
          </div>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Reponsable</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Nom:</strong> {dechargeData.decharge.collaborateur?.nom}
              </div>
              <div style={styles.infoItem}>
                <strong>Prénom:</strong> {dechargeData.decharge.collaborateur?.prenom}
              </div>
              <div style={styles.infoItem}>
                <strong>CIN:</strong> {dechargeData.decharge.collaborateur?.cin}
              </div>
              <div style={styles.infoItem}>
                <strong>CNSS:</strong> {dechargeData.decharge.collaborateur?.cnss}
              </div>
              <div style={styles.infoItem}>
                <strong>Poste:</strong>{" "}
                {dechargeData.decharge.collaborateur?.poste?.poste}
              </div>
              <div style={styles.infoItem}>
                <strong>Département:</strong>{" "}
                {dechargeData.decharge.collaborateur?.departement?.departement}
              </div>
              <div style={styles.infoItem}>
                <strong>Service:</strong>{" "}
                {dechargeData.decharge.collaborateur?.service?.service}
              </div>
              <div style={styles.infoItem}>
                <strong>Site:</strong> {dechargeData.decharge.collaborateur?.site?.site}
              </div>
              <div style={styles.infoItem}>
                <strong>Catégorie:</strong>{" "}
                {dechargeData.decharge.collaborateur?.categorie?.categorie}
              </div>
            </div>
          </div>
        </div>

        {/* Partie centrale */}
        <div style={styles.centerPanel}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Date et Heure de Décharge</h3>
            <div style={styles.dateTimeDisplay}>
              {dechargeData.dateAffectation}{" "}
              {dechargeData.heureDebut && `à ${dechargeData.heureDebut}`}
            </div>
          </div>
        

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Kilométrage</h3>
            <div style={styles.kilometrageDisplay}>
              {dechargeData.kilometres} km
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Lieu d'arrêt</h3>
            <div style={styles.infoBadge}>
              {dechargeData.decharge?.lieuArret?.lieu || "Non spécifié"}
            </div>
          </div>

      

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Commentaire</h3>
            <div style={styles.commentDisplay}>
              {dechargeData.decharge?.commentaire || "Aucun commentaire"}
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
                  {renderBooleanValue(dechargeData.decharge?.carteGrise)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Assurance:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.assurance)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Visite technique:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.visiteTechnique)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Vignette:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.vignette)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet circulation:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.carnetCirculationTaxeTonnage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet tachygraphe:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.carnetTachygraphe)}
                </div>
              </div>

              {/* Équipements */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Équipements</h4>
                <div style={styles.attributeItem}>
                  <span>Extincteurs:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.extincteurs)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Triangle de panne:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.triangleDePanne)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Cric/Clé roue:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.cricCleRoue)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Manivelle:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.manivelle)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Pneu de secours:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.pneuDeSecours)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Poste radio:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.posteRadio)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Casque:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.casque)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Rétroviseur accessoire:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.retroviseurAccessoire
                  )}
                </div>
              </div>

              {/* État extérieur */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>État extérieur</h4>
                <div style={styles.attributeItem}>
                  <span>Aucune fissure des vitres:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.aucuneFissureDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la cabine:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDeLaCabine)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la caisse:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDeLaCaisse)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des pneus:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDesPneus)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des batteries:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDesBatteries)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des rétroviseurs:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.etatDesRetroviseurs
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de siège:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDeSiege)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de calandre:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDeCalandre)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de caisson:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDeCaisson)}
                </div>
              </div>

              {/* Fonctionnalités */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Fonctionnalités</h4>
                <div style={styles.attributeItem}>
                  <span>Signales/Clignotants:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.signalesClignotants
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Feux arrière/stop:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.feuxArriereFeuxDeStop
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État moteur:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatMoteur)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Par-choc avant/arrière:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.parChocAvantEtArriere
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Serrures/verrouillage:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.serruresEtVerrouillage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Fonctionnement vitres:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.fonctionnementDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Câble de scellage:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.cableDeSellage)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État d'habillage:</span>{" "}
                  {renderBooleanValue(dechargeData.decharge?.etatDhabillage)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Flexible de gonflage:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.flexibleDeGonflage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Fonctionnement des freins:</span>{" "}
                  {renderBooleanValue(
                    dechargeData.decharge?.fonctionnementDesFreins
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partie droite - Images */}
        <div style={styles.rightPanel}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Photos de la Décharge</h3>
            <div style={styles.imagesContainer}>
              {images.length > 0 ? (
                images.map((img, index) => (
                  <div key={index} style={styles.imageWrapper}>
                    <img
                      src={`${process.env.REACT_APP_API_URL}api/adminuser/files/image/${img}`}
                      alt={`Décharge ${index + 1}`}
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

// Les styles sont identiques à ceux de DetailsEtatMaintenance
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
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "white",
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
  dateTimeDisplay: {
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
    border: "none",
    cursor: "pointer",
    width: "100%",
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
  infoBadge: {
    backgroundColor: "#f0f0f0",
    padding: "8px 12px",
    borderRadius: "20px",
    display: "inline-block",
    fontSize: "0.85rem",
  },
};

export default DetailsEtatDecharge;
