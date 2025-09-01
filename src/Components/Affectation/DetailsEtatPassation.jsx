import React, { useState, useEffect } from "react";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { AffectationService } from "../../Services/AffectationService";
import { useToast } from "../../Contexts/ToastContext";
import axios from "axios";

const DetailsEtatPassation = () => {
  const [passationData, setPassationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {
    idVehicule,
    etatpassationdetails,
    setetatpassationdetails,
    etatpassationdetailsID,
    setetatpassationdetailsID,
    setopenModalPassation,
  } = useAffectation();
  const { showHideToast } = useToast();
  function onClose() {
    setetatpassationdetails(false);
    setopenModalPassation(true);
  }

  useEffect(() => {
    const fetchPassationDetails = async () => {
      try {
        const response = await AffectationService.getById(
          etatpassationdetailsID
        );
        setPassationData(response);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPassationDetails();
  }, [idVehicule]);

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
    // Cette fonction sera implémentée selon votre API
    console.log("Téléchargement de l'image:", imageUrl, imageLabel);
    const filename = imageUrl.split("/").pop();
    try {
      const response = await axios.get(
        process.env.REACT_APP_API_URL +
          `api/adminuser/files/download/${filename}`,
        {
          responseType: "blob", // important pour les fichiers binaires
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`, // ajout du token
          },
        }
      );

      // Crée un lien temporaire pour déclencher le téléchargement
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
    passationData?.passation?.img1,
    passationData?.passation?.img2,
    passationData?.passation?.img3,
    passationData?.passation?.img4,
    passationData?.passation?.img5,
    passationData?.passation?.img6,
    passationData?.passation?.img7,
    passationData?.passation?.img8,
  ].filter((img) => img !== null);

  if (loading) return <div style={styles.loading}>Chargement en cours...</div>;
  if (error) return <div style={styles.error}>Erreur: {error}</div>;
  if (!passationData) return showHideToast("Aucune donnée disponible", "info");

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>Détails de la Passation</h2>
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
                <strong>Matricule:</strong> {passationData.vehicule?.matricule}
              </div>
              <div style={styles.infoItem}>
                <strong>Mat AX:</strong> {passationData.vehicule?.matAX}
              </div>
              <div style={styles.infoItem}>
                <strong>WW:</strong> {passationData.vehicule?.ww}
              </div>
              <div style={styles.infoItem}>
                <strong>Numéro châssis:</strong>{" "}
                {passationData.vehicule?.numeroChasse}
              </div>
              <div style={styles.infoItem}>
                <strong>DMC:</strong>{" "}
                {new Date(passationData.vehicule?.dmc).toLocaleDateString()}
              </div>
              <div style={styles.infoItem}>
                <strong>Type:</strong> {passationData.vehicule?.typeVehicule}
              </div>
              <div style={styles.infoItem}>
                <strong>Marque:</strong>{" "}
                {passationData.vehicule?.marque?.marque}
              </div>
              <div style={styles.infoItem}>
                <strong>Modèle:</strong>{" "}
                {passationData.vehicule?.modele?.modele}
              </div>
              <div style={styles.infoItem}>
                <strong>Énergie:</strong>{" "}
                {passationData.vehicule?.energie?.energie}
              </div>
              <div style={styles.infoItem}>
                <strong>Tonnage:</strong>{" "}
                {passationData.vehicule?.tonnage?.tonnage}
              </div>
            </div>
          </div>

          {/* Infos collaborateur */}
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Informations du Collaborateur</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <strong>Nom:</strong> {passationData.collaborateur?.nom}
              </div>
              <div style={styles.infoItem}>
                <strong>Prénom:</strong> {passationData.collaborateur?.prenom}
              </div>
              <div style={styles.infoItem}>
                <strong>CIN:</strong> {passationData.collaborateur?.cin}
              </div>
              <div style={styles.infoItem}>
                <strong>CNSS:</strong> {passationData.collaborateur?.cnss}
              </div>
              <div style={styles.infoItem}>
                <strong>Date embauche:</strong>{" "}
                {new Date(
                  passationData.collaborateur?.dateEmb
                ).toLocaleDateString()}
              </div>
              <div style={styles.infoItem}>
                <strong>Poste:</strong>{" "}
                {passationData.collaborateur?.poste?.poste}
              </div>
              <div style={styles.infoItem}>
                <strong>Département:</strong>{" "}
                {passationData.collaborateur?.departement?.departement}
              </div>
              <div style={styles.infoItem}>
                <strong>Service:</strong>{" "}
                {passationData.collaborateur?.service?.service}
              </div>
              <div style={styles.infoItem}>
                <strong>Site:</strong> {passationData.collaborateur?.site?.site}
              </div>
              <div style={styles.infoItem}>
                <strong>Catégorie:</strong>{" "}
                {passationData.collaborateur?.categorie?.categorie}
              </div>
            </div>
          </div>
        </div>

        {/* Partie centrale */}
        <div style={styles.centerPanel}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Date et Heure d'Affectation</h3>
            <div style={styles.dateTimeDisplay}>
              {passationData.dateAffectation}{" "}
              {passationData.heureDebut && `à ${passationData.heureDebut}`}
            </div>
            <h3 style={styles.sectionTitle}>Periode</h3>
            <div style={styles.dateTimeDisplay}>{passationData.periode}</div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Kilométrage</h3>
            <div style={styles.kilometrageDisplay}>
              {passationData.kilometres} km
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Commentaire</h3>
            <div style={styles.commentDisplay}>
              {passationData.passation?.commentaire || "Aucun commentaire"}
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Détails supplémentaires</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
              {passationData.passation?.fonction && (
                <div style={styles.infoBadge}>
                  <span style={styles.badgeLabel}>Fonction:</span>{" "}
                  {passationData.passation.fonction}
                </div>
              )}
              {passationData.passation?.machine && (
                <div style={styles.infoBadge}>
                  <span style={styles.badgeLabel}>Machine:</span>{" "}
                  {passationData.passation.machine}
                </div>
              )}
              {passationData.passation?.affectation && (
                <div style={styles.infoBadge}>
                  <span style={styles.badgeLabel}>Affectation:</span>{" "}
                  {passationData.passation.affectation}
                </div>
              )}
              {passationData.passation?.ville && (
                <div style={styles.infoBadge}>
                  <span style={styles.badgeLabel}>Ville:</span>{" "}
                  {passationData.passation.ville}
                </div>
              )}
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
                  {renderBooleanValue(passationData.passation?.carteGrise)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Assurance:</span>{" "}
                  {renderBooleanValue(passationData.passation?.assurance)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Visite technique:</span>{" "}
                  {renderBooleanValue(passationData.passation?.visiteTechnique)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Vignette:</span>{" "}
                  {renderBooleanValue(passationData.passation?.vignette)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet circulation:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.carnetCirculationTaxeTonnage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Carnet tachygraphe:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.carnetTachygraphe
                  )}
                </div>
              </div>

              {/* Équipements */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Équipements</h4>
                <div style={styles.attributeItem}>
                  <span>Extincteurs:</span>{" "}
                  {renderBooleanValue(passationData.passation?.extincteurs)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Triangle de panne:</span>{" "}
                  {renderBooleanValue(passationData.passation?.triangleDePanne)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Cric/Clé roue:</span>{" "}
                  {renderBooleanValue(passationData.passation?.cricCleRoue)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Manivelle:</span>{" "}
                  {renderBooleanValue(passationData.passation?.manivelle)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Pneu de secours:</span>{" "}
                  {renderBooleanValue(passationData.passation?.pneuDeSecours)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Poste radio:</span>{" "}
                  {renderBooleanValue(passationData.passation?.posteRadio)}
                </div>
              </div>

              {/* État extérieur */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>État extérieur</h4>
                <div style={styles.attributeItem}>
                  <span>Aucune fissure des vitres:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.aucuneFissureDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la cabine:</span>{" "}
                  {renderBooleanValue(passationData.passation?.etatDeLaCabine)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État de la caisse:</span>{" "}
                  {renderBooleanValue(passationData.passation?.etatDeLaCaisse)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des pneus:</span>{" "}
                  {renderBooleanValue(passationData.passation?.etatDesPneus)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des batteries:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.etatDesBatteries
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État des rétroviseurs:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.etatDesRetroviseurs
                  )}
                </div>
              </div>

              {/* Fonctionnalités */}
              <div style={styles.attributeGroup}>
                <h4 style={styles.groupTitle}>Fonctionnalités</h4>
                <div style={styles.attributeItem}>
                  <span>Signales/Clignotants:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.signalesClignotants
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Feux arrière/stop:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.feuxArriereFeuxDeStop
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>État moteur:</span>{" "}
                  {renderBooleanValue(passationData.passation?.etatMoteur)}
                </div>
                <div style={styles.attributeItem}>
                  <span>Par-choc avant/arrière:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.parChocAvantEtArriere
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Serrures/verrouillage:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.serruresEtVerrouillage
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Fonctionnement vitres:</span>{" "}
                  {renderBooleanValue(
                    passationData.passation?.fonctionnementDesVitres
                  )}
                </div>
                <div style={styles.attributeItem}>
                  <span>Câble de scellage:</span>{" "}
                  {renderBooleanValue(passationData.passation?.cableDeScellage)}
                </div>
                <div style={styles.attributeItem}>
                  <span>État d'habillage:</span>{" "}
                  {renderBooleanValue(passationData.passation?.etatDhabillage)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partie droite - Images */}
        <div style={styles.rightPanel}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Photos de la Passation</h3>
            <div style={styles.imagesContainer}>
              {images.length > 0 ? (
                images.map((img, index) => (
                  <div key={index} style={styles.imageWrapper}>
                    <img
                      src={`${process.env.REACT_APP_API_URL}api/adminuser/files/image/${img}`}
                      alt={`Passation ${index + 1}`}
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

export default DetailsEtatPassation;
