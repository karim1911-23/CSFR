import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { stylesMaint } from "../../utils/Styles";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { useToast } from "../../Contexts/ToastContext";
import {
  attributeLabels,
  buildImageName,
  dateSimple,
  downloadPdfMaintenance,
  heureComplet,
  heureCompletUpload,
  optionsParType,
} from "../../utils/constants/PassationConstants";
import { LieuArretService } from "../../Services/Vehicule/LieuArretService";
import { buildImageNameM } from "../../utils/constants/PassationConstants";
import { AffectationService } from "../../Services/AffectationService";
import { MaintenanaceService } from "../../Services/MaintenanaceService";
import { ClientService } from "../../Services/ClientService";

export default function Maintenance() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [lieuxArret, setLieuxArret] = useState([]);
  const [praistatiare, setpraistatiare] = useState([]);
  const [selectedCollaborateur, setSelectedCollaborateur] = useState(null);
  const [selectedLieuArret, setSelectedLieuArret] = useState(null);
  const [selectedprestataire, setSelectedprestataire] = useState(null);
  const [collabSearchTerm, setCollabSearchTerm] = useState("");
  const [lieuSearchTerm, setLieuSearchTerm] = useState("");
  const [praistatireS, setpraistatireS] = useState("");
  const [lieuDropdownOpen, setLieuDropdownOpen] = useState(false);
  const [collabDropdownOpen, setCollabDropdownOpen] = useState(false);
  const [praistatireDropdownOpen, setpraistatireDropdownOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingLieux, setLoadingLieux] = useState(true);
  const [uploadedImages, setUploadedImages] = useState([]);
  const { showHideToast } = useToast();

  const {
    maintenance,
    setmaintenance,
    idVehicule,
    matriculeA,
    typeVehicule,
    dataCollab,
    attributs,
    setAttributs,
  } = useAffectation();

  const [kilometrage, setKilometrage] = useState("");
  const [commentaire, setCommentaire] = useState("");
  const [dateIntervention, setDateIntervention] = useState(dateSimple);
  const [heureIntervention, setHeureIntervention] = useState(heureComplet);
  const [affectaion, setAffectation] = useState({
    typeAffectation: "maintenance",
    dateAffectation: dateSimple,
    kilometres: "",
    vehicule: { id: idVehicule },
    heureDebut: heureComplet,
    collaborateur: dataCollab?.id ? { id: dataCollab?.id } : null,
    decharge: { id: null },
  });

  const filteredCollaborateurs = collaborateurs.filter((collab) => {
    const fullName = `${collab?.prenom || ""} ${
      collab?.nom || ""
    }`.toLowerCase();
    return fullName.includes(collabSearchTerm.toLowerCase());
  });

  const filteredLieuxArret = lieuxArret.filter((lieu) =>
    lieu.lieu.toLowerCase().includes(lieuSearchTerm.toLowerCase())
  );
  const filteredP = praistatiare.filter((p) =>
    p.nom.toLowerCase().includes(praistatireS.toLowerCase())
  );

  // Charger la liste des collaborateurs et lieux d'arrêt
  useEffect(() => {
    const fetchData = async () => {
      try {
        const lieuxResponse = await LieuArretService.getAll();
        const praistatiareR = await ClientService.getAllM();
        const responsablesResponse = await CollaborateurService.getAll();
        setLieuxArret(lieuxResponse);
        setCollaborateurs(responsablesResponse);
        setpraistatiare(praistatiareR);
        setLoading(false);
        setLoadingLieux(false);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        setLoading(false);
        setLoadingLieux(false);
      }
    };

    fetchData();
  }, []);

  const handleAttributChange = (name) => {
    setAttributs((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (uploadedImages.length + files.length > 10) {
      showHideToast(
        "Vous ne pouvez pas télécharger plus de 10 images !",
        "error"
      );
      return;
    }

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setUploadedImages([...uploadedImages, ...newImages]);
  };

  const removeImage = (index) => {
    const newImages = [...uploadedImages];
    URL.revokeObjectURL(newImages[index].preview);
    newImages.splice(index, 1);
    setUploadedImages(newImages);
  };

 const handleSubmit = async () => {
   try {
     console.log("Selected Prestataire ID:", selectedprestataire?.id);

     const formData = new FormData();
     const extensions = uploadedImages.map((img) => {
       const nameParts = img.file.name.split(".");
       return nameParts.length > 1 ? "." + nameParts.pop() : "";
     });

     uploadedImages.forEach((image) => {
       formData.append("file", image.file);
     });

     formData.append("matricule", matriculeA);
     formData.append("date", dateSimple);
     formData.append("heure", heureCompletUpload);
     formData.append("type", "maintenance");

     // Nettoyer les champs relationnels problématiques dans `attributs`
     const cleanedAttributs = { ...attributs };
     delete cleanedAttributs.fonction;
     delete cleanedAttributs.ville;
     delete cleanedAttributs.affectation;
     delete cleanedAttributs.machine;

     const maintenanceData = {
       ...cleanedAttributs,
       commentaire,
       dateIntervention,
       heureIntervention,
       img1: buildImageNameM(0, matriculeA, extensions),
       img2: buildImageNameM(1, matriculeA, extensions),
       img3: buildImageNameM(2, matriculeA, extensions),
       img4: buildImageNameM(3, matriculeA, extensions),
       img5: buildImageNameM(4, matriculeA, extensions),
       img6: buildImageNameM(5, matriculeA, extensions),
       img7: buildImageNameM(6, matriculeA, extensions),
       img8: buildImageNameM(7, matriculeA, extensions),
       img9: buildImageNameM(8, matriculeA, extensions),
       img10: buildImageNameM(9, matriculeA, extensions),
     };

     const updatedAffectation = {
       ...affectaion,
       kilometres: kilometrage,
     };

     console.log("Dta :", maintenanceData);
     console.log("DtaA :", updatedAffectation);

     const res = await MaintenanaceService.create(
       maintenanceData,
       selectedprestataire.id,
       selectedCollaborateur.id,
       selectedLieuArret.id
     );

     if (res.id) {
       await AffectationService.createAffectation(updatedAffectation, res.id);

       await axios({
         method: "POST",
         url:
           process.env.REACT_APP_API_URL +
           "api/adminuser/files/uploadMultipleP",
         data: formData,
         headers: {
           Authorization: `Bearer ${sessionStorage.getItem("token")}`,
         },
       });

       showHideToast("Maintenance enregistrée avec succès");
       onClose();
     }
   } catch (error) {
     console.error("Erreur lors de la validation:", error);
     showHideToast("Une erreur est survenue lors de l'enregistrement", "error");
   }
 };

  const onClose = () => setmaintenance(!maintenance);

  const getVisibleAttributs = (step) => {
    if (!typeVehicule || !optionsParType[typeVehicule]) return [];
    const { doc, equip, constat } = optionsParType[typeVehicule];
    switch (step) {
      case 1:
        return doc;
      case 2:
        return equip;
      case 3:
        return constat;
      default:
        return [];
    }
  };

  const renderCheckbox = (name) => (
    <label style={stylesMaint.checkboxItem}>
      <input
        type="checkbox"
        style={stylesMaint.checkbox}
        checked={attributs[name]}
        onChange={() => handleAttributChange(name)}
      />
      {attributeLabels[name] || name}
    </label>
  );

  return (
    <div style={stylesMaint.container}>
      <div style={stylesMaint.header}>
        <h2 style={stylesMaint.title}>Maintenance {typeVehicule}</h2>
        <button style={stylesMaint.closeButton} onClick={onClose}>
          ×
        </button>
      </div>

      <div style={stylesMaint.mainContent}>
        <div style={stylesMaint.leftPanel}>
          <input
            type="number"
            placeholder="Kilométrage"
            style={stylesMaint.kilometrageInput}
            value={kilometrage}
            onChange={(e) => setKilometrage(e.target.value)}
          />

          <div style={stylesMaint.dateTimeContainer}>
            <input
              type="date"
              placeholder="Date intervention"
              style={stylesMaint.dateInput}
              value={dateIntervention}
              onChange={(e) => setDateIntervention(e.target.value)}
            />
            <input
              type="time"
              placeholder="Heure intervention"
              style={stylesMaint.timeInput}
              value={heureIntervention}
              onChange={(e) => setHeureIntervention(e.target.value)}
            />
          </div>

          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un prestataire..."
              style={stylesMaint.selectInput}
              value={
                selectedprestataire
                  ? `${selectedprestataire.nom} `
                  : praistatireS
              }
              onChange={(e) => {
                setpraistatireS(e.target.value);
                setSelectedprestataire(null);
              }}
              onFocus={() => setpraistatireDropdownOpen(true)}
              onBlur={() =>
                setTimeout(() => setpraistatireDropdownOpen(false), 200)
              }
            />

            {praistatireDropdownOpen && (
              <div style={stylesMaint.dropdownMenu}>
                {loading ? (
                  <div style={stylesMaint.dropdownText}>Chargement...</div>
                ) : filteredP.length > 0 ? (
                  filteredP.map((collab) => (
                    <div
                      key={collab.id}
                      style={stylesMaint.dropdownItem}
                      onMouseDown={() => {
                        setSelectedprestataire(collab);
                        setpraistatireS("");
                        setpraistatireDropdownOpen(false);
                      }}
                    >
                      {collab.nom}
                    </div>
                  ))
                ) : (
                  <div style={stylesMaint.dropdownText}>
                    Aucun Client trouvé
                  </div>
                )}
              </div>
            )}
          </div>

          {/* """""""""""" */}
          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un collaborateur..."
              style={stylesMaint.selectInput}
              value={
                selectedCollaborateur
                  ? `${selectedCollaborateur.prenom} ${selectedCollaborateur.nom}`
                  : collabSearchTerm
              }
              onChange={(e) => {
                setCollabSearchTerm(e.target.value);
                setSelectedCollaborateur(null);
              }}
              onFocus={() => setCollabDropdownOpen(true)}
              onBlur={() => setTimeout(() => setCollabDropdownOpen(false), 200)}
            />

            {collabDropdownOpen && (
              <div style={stylesMaint.dropdownMenu}>
                {loading ? (
                  <div style={stylesMaint.dropdownText}>Chargement...</div>
                ) : filteredCollaborateurs.length > 0 ? (
                  filteredCollaborateurs.map((collab) => (
                    <div
                      key={collab.id}
                      style={stylesMaint.dropdownItem}
                      onMouseDown={() => {
                        setSelectedCollaborateur(collab);
                        setCollabSearchTerm("");
                        setCollabDropdownOpen(false);
                      }}
                    >
                      {collab.prenom} {collab.nom}
                    </div>
                  ))
                ) : (
                  <div style={stylesMaint.dropdownText}>
                    Aucun collaborateur trouvé
                  </div>
                )}
              </div>
            )}
          </div>

          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un lieu d'arrêt..."
              style={stylesMaint.selectInput}
              value={
                selectedLieuArret
                  ? lieuxArret.find((l) => l.id === selectedLieuArret.id)?.lieu
                  : lieuSearchTerm
              }
              onChange={(e) => {
                setLieuSearchTerm(e.target.value);
                setSelectedLieuArret(null);
              }}
              onFocus={() => setLieuDropdownOpen(true)}
              onBlur={() => setTimeout(() => setLieuDropdownOpen(false), 200)}
            />

            {lieuDropdownOpen && (
              <div style={stylesMaint.dropdownMenu}>
                {loadingLieux ? (
                  <div style={stylesMaint.dropdownText}>Chargement...</div>
                ) : filteredLieuxArret.length > 0 ? (
                  filteredLieuxArret.map((lieu) => (
                    <div
                      key={lieu.id}
                      style={stylesMaint.dropdownItem}
                      onMouseDown={() => {
                        setSelectedLieuArret(lieu);
                        setLieuSearchTerm("");
                        setLieuDropdownOpen(false);
                      }}
                    >
                      {lieu.lieu} ({lieu.id})
                    </div>
                  ))
                ) : (
                  <div style={stylesMaint.dropdownText}>Aucun lieu trouvé</div>
                )}
              </div>
            )}
          </div>

          {selectedCollaborateur && (
            <div style={stylesMaint.infoContainer}>
              <h3>Informations du collaborateur</h3>
              <div style={stylesMaint.infoItem}>
                <strong>Nom:</strong> {selectedCollaborateur.nom}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Prénom:</strong> {selectedCollaborateur.prenom}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Poste:</strong>{" "}
                {selectedCollaborateur.poste?.poste || "N/A"}
              </div>
            </div>
          )}

          {selectedLieuArret && (
            <div style={stylesMaint.infoContainer}>
              <h3>Informations du lieu</h3>
              <div style={stylesMaint.infoItem}>
                <strong>Nom:</strong> {selectedLieuArret.nom}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Code:</strong> {selectedLieuArret.code}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Localisation:</strong> {selectedLieuArret.localisation}
              </div>
            </div>
          )}

          <textarea
            placeholder="Commentaire..."
            style={stylesMaint.commentaireTextarea}
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
          />

          <div style={stylesMaint.uploadContainer}>
            <h4>Ajouter des photos</h4>
            <label style={stylesMaint.uploadButton}>
              Choisir des fichiers
              <input
                type="file"
                multiple
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
                disabled={uploadedImages.length >= 10}
              />
            </label>
            <p>Formats acceptés: JPG, PNG (max 5Mo par image)</p>

            {uploadedImages.length > 0 && (
              <div style={stylesMaint.imagePreviewContainer}>
                {uploadedImages.map((image, index) => (
                  <div key={index} style={stylesMaint.imagePreview}>
                    <img
                      src={image.preview}
                      alt={`Preview ${index}`}
                      style={stylesMaint.imagePreviewImg}
                    />
                    <button
                      style={stylesMaint.removeImageButton}
                      onClick={() => removeImage(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={stylesMaint.rightPanel}>
          {dataCollab && (
            <div style={stylesMaint.currentCollabContainer}>
              <h3>Collaborateur actuel</h3>
              <div style={stylesMaint.infoItem}>
                <strong>Nom:</strong> {dataCollab.nom}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Prénom:</strong> {dataCollab.prenom}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Poste:</strong> {dataCollab.poste?.poste || "N/A"}
              </div>
              <div style={stylesMaint.infoItem}>
                <strong>Service:</strong> {dataCollab.service?.service || "N/A"}
              </div>
              {dataCollab.vehicule && (
                <>
                  <div style={stylesMaint.infoItem}>
                    <strong>Véhicule:</strong> {dataCollab.vehicule.marque}{" "}
                    {dataCollab.vehicule.modele}
                  </div>
                  <div style={stylesMaint.infoItem}>
                    <strong>Matricule:</strong> {dataCollab.vehicule.matricule}
                  </div>
                </>
              )}
            </div>
          )}

          <div style={stylesMaint.stepContainer}>
            {currentStep === 1 && (
              <>
                <h3 style={stylesMaint.stepTitle}>Documents du véhicule</h3>
                <div style={stylesMaint.checkboxGroup}>
                  {getVisibleAttributs(1).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h3 style={stylesMaint.stepTitle}>Équipements du véhicule</h3>
                <div style={stylesMaint.checkboxGroup}>
                  {getVisibleAttributs(2).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <h3 style={stylesMaint.stepTitle}>État du véhicule</h3>
                <div style={stylesMaint.checkboxGroup}>
                  {getVisibleAttributs(3).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}
          </div>

          <div style={stylesMaint.buttonGroup}>
            {currentStep > 1 && (
              <button
                style={{
                  ...stylesMaint.actionButton,
                  ...stylesMaint.prevButton,
                }}
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Précédent
              </button>
            )}

            {currentStep < 3 ? (
              <button
                style={{
                  ...stylesMaint.actionButton,
                  ...stylesMaint.nextButton,
                }}
                onClick={() => setCurrentStep(currentStep + 1)}
              >
                Suivant
              </button>
            ) : (
              <div style={{ flex: 1 }}></div>
            )}
          </div>
        </div>
      </div>

      <div style={stylesMaint.footerButtons}>
      
        <button
          style={{ ...stylesMaint.actionButton, ...stylesMaint.validateButton }}
          onClick={handleSubmit}
          disabled={
            !selectedCollaborateur || !selectedLieuArret || !kilometrage
          }
        >
          Valider la maintenance
        </button>
      </div>
    </div>
  );
}
