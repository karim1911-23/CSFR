import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { stylesPas } from "../../utils/Styles";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { PassationService } from "../../Services/PassationService";
import { AffectationService } from "../../Services/AffectationService";
import { useToast } from "../../Contexts/ToastContext";
import {
  attributeLabels,
  buildImageName,
  dateSimple,
  downloadPdfPassation,
  heureComplet,
  heureCompletUpload,
  optionsParType,
} from "../../utils/constants/PassationConstants";

export default function Passation() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [selectedCollaborateurId, setSelectedCollaborateurId] = useState("");
  const [selectedCollaborateur, setSelectedCollaborateur] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const {
    passation,
    setPassation,
    idVehicule,
    matriculeA,
    typeVehicule,
    dataCollab,
    attributs,
    setAttributs,
    clicked,
    setclicked,
  } = useAffectation();
  const [kilometrage, setKilometrage] = useState("");
  const [commentaire, setCommentaire] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);
  const { showHideToast } = useToast();
  const [ville, setVille] = useState("");

  // Options dynamiques selon le type de véhicule
  const [fonctionOptions, setFonctionOptions] = useState([]);
  const [machineOptions, setMachineOptions] = useState([]);
  const [affectationOptions, setAffectationOptions] = useState([]);
  const [collabSearchTerm, setCollabSearchTerm] = useState("");
  const [collabDropdownOpen, setCollabDropdownOpen] = useState(false);

  const filteredCollaborateurs = collaborateurs.filter((collab) => {
    const fullName = `${collab.prenom} ${collab.nom}`.toLowerCase();
    return fullName.includes(collabSearchTerm.toLowerCase());
  });
  const [selectedFonction, setSelectedFonction] = useState("");
  const [selectedMachine, setSelectedMachine] = useState("");
  const [selectedAffectation, setSelectedAffectation] = useState("");

  const [affectaion, setAffectation] = useState({
    typeAffectation: "passation",
    dateAffectation: dateSimple,
    kilometrage: "",
    heureDebut: heureComplet,
    vehicule: { id: idVehicule },
    collaborateur: { id: "" },
    passation: { id: null },
  });

  const handleFonctionChange = (e) => {
    setAttributs((prev) => ({ ...prev, fonction: e.target.value }));
  };

  const handleMachineChange = (e) => {
    setAttributs((prev) => ({ ...prev, machine: e.target.value }));
  };

  const handleAffectationChange = (e) => {
    setAttributs((prev) => ({ ...prev, affectation: e.target.value }));
  };
  const handleVilleChange = (e) => {
    setAttributs((prev) => ({ ...prev, ville: e.target.value }));
  };

  useEffect(() => {
    if (typeVehicule && optionsParType[typeVehicule]) {
      const options = optionsParType[typeVehicule];
      setFonctionOptions(options.fonction);
      setMachineOptions(options.machine);
      setAffectationOptions(options.affectation);
    } else {
      setFonctionOptions([]);
      setMachineOptions([]);
      setAffectationOptions([]);
    }
  }, [typeVehicule]);

  // Charger la liste des collaborateurs
  useEffect(() => {
    const fetchCollaborateurs = async () => {
      try {
        const response = await CollaborateurService.getAll();
        setCollaborateurs(response);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement des collaborateurs:", error);
        setLoading(false);
      }
    };

    fetchCollaborateurs();
  }, []);

  const handleAttributChange = (name) => {
    setAttributs((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (uploadedImages.length + files.length > 10) {
      showHideToast("Vous ne pouvez pas télécharger plus de 10 images !","error");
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
    // Vérification si collaborateur est déjà affecté activement
    const affectationActive = await AffectationService.getByCId(
      selectedCollaborateurId
    );

    if (affectationActive) {
      showHideToast(
        "Ce collaborateur est déjà affecté à un véhicule actif.",
        "info"
      );
      return;
    }

    const formData = new FormData();
    const extensions = uploadedImages.map((img) => {
      const nameParts = img.file.name.split(".");
      return nameParts.length > 1 ? "." + nameParts.pop() : "";
    });

    uploadedImages.forEach((image, index) => {
      formData.append(`file`, image.file);
    });

    formData.append("matricule", matriculeA);
    formData.append("date", dateSimple);
    formData.append("heure", heureCompletUpload);
    formData.append("type", "passation");

    const updatedAffectation = {
      ...affectaion,
      kilometres: kilometrage,
      collaborateur: {
        id: selectedCollaborateurId,
      },
    };

    const updatedAttributs = {
      ...attributs,
      img1: buildImageName(0, matriculeA, extensions),
      img2: buildImageName(1, matriculeA, extensions),
      img3: buildImageName(2, matriculeA, extensions),
      img4: buildImageName(3, matriculeA, extensions),
      img5: buildImageName(4, matriculeA, extensions),
      img6: buildImageName(5, matriculeA, extensions),
      img7: buildImageName(6, matriculeA, extensions),
      img8: buildImageName(7, matriculeA, extensions),
      img9: buildImageName(8, matriculeA, extensions),
      img10: buildImageName(9, matriculeA, extensions),
    };

    // Création de la passation
    const res = await PassationService.create(updatedAttributs);
    let resA = null;
    if (res.id) {
      resA = await AffectationService.createAffectation(
        updatedAffectation,
        res.id,
        dataCollab?.id
      );
    }

    // Upload des images
    await axios({
      method: "POST",
      url:
        process.env.REACT_APP_API_URL + "api/adminuser/files/uploadMultipleP",
      data: formData,
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });

    await downloadPdfPassation(resA.id);

    showHideToast("Passation créée avec succès");
    onClose();
    setclicked(clicked+1)
  } catch (error) {
    console.error("Erreur lors de la validation:", error);
    showHideToast("Une erreur est survenue lors de la validation", "error");
  }
};

  const onClose = () => setPassation(!passation);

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
    <label style={stylesPas.checkboxItem}>
      <input
        type="checkbox"
        style={stylesPas.checkbox}
        checked={attributs[name]}
        onChange={() => handleAttributChange(name)}
      />
      {attributeLabels[name] || name}
    </label>
  );

  return (
    <div style={stylesPas.container}>
      <div style={stylesPas.header}>
        <h2 style={stylesPas.title}>Passation {typeVehicule}</h2>
        <button style={stylesPas.closeButton} onClick={onClose}>
          ×
        </button>
      </div>

      <div style={stylesPas.mainContent}>
        <div style={stylesPas.leftPanel}>
          <input
            type="number"
            placeholder="Kilométrage"
            style={stylesPas.kilometrageInput}
            value={kilometrage}
            onChange={(e) => setKilometrage(e.target.value)}
          />

          <input
            type="text"
            placeholder="Ville"
            style={stylesPas.selectInput}
            value={attributs.ville}
            onChange={handleVilleChange}
          />

          {fonctionOptions.length > 0 && (
            <select
              style={stylesPas.selectInput}
              value={attributs.fonction}
              onChange={handleFonctionChange}
            >
              <option value="">Sélectionner une fonction</option>
              {fonctionOptions.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}

          {/* Champ Machine */}
          {machineOptions.length > 0 && (
            <select
              style={stylesPas.selectInput}
              value={attributs.machine}
              onChange={handleMachineChange}
            >
              <option value="">Sélectionner une machine</option>
              {machineOptions.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}

          {/* Champ Affectation */}
          {affectationOptions.length > 0 && (
            <select
              style={stylesPas.selectInput}
              value={attributs.affectation}
              onChange={handleAffectationChange}
            >
              <option value="">Sélectionner une affectation</option>
              {affectationOptions.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}

          <textarea
            placeholder="Commentaire..."
            style={stylesPas.commentaireTextarea}
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
          />

          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un collaborateur..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
              value={
                selectedCollaborateur
                  ? `${selectedCollaborateur.prenom} ${selectedCollaborateur.nom}`
                  : collabSearchTerm
              }
              onChange={(e) => {
                setCollabSearchTerm(e.target.value);
                setSelectedCollaborateur(null);
                setSelectedCollaborateurId("");
              }}
              onFocus={() => setCollabDropdownOpen(true)}
              onBlur={() => setTimeout(() => setCollabDropdownOpen(false), 200)}
            />

            {collabDropdownOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  maxHeight: "200px",
                  overflowY: "auto",
                  backgroundColor: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  zIndex: 1000,
                }}
              >
                {loading ? (
                  <div style={{ padding: "10px", color: "#666" }}>
                    Chargement...
                  </div>
                ) : filteredCollaborateurs.length > 0 ? (
                  filteredCollaborateurs.map((collab) => (
                    <div
                      key={collab.id}
                      style={{
                        padding: "10px",
                        cursor: "pointer",
                        borderBottom: "1px solid #eee",
                        ":hover": {
                          backgroundColor: "#f5f5f5",
                        },
                      }}
                      onMouseDown={() => {
                        setSelectedCollaborateur(collab);
                        setSelectedCollaborateurId(collab.id);
                        setCollabSearchTerm("");
                        setCollabDropdownOpen(false);
                      }}
                    >
                      {collab.prenom} {collab.nom}
                    </div>
                  ))
                ) : (
                  <div style={{ padding: "10px", color: "#666" }}>
                    Aucun collaborateur trouvé
                  </div>
                )}
              </div>
            )}
          </div>

          {selectedCollaborateur && (
            <div style={stylesPas.infoContainer}>
              <h3>Informations du collaborateur</h3>
              <div style={stylesPas.infoItem}>
                <strong>Nom:</strong> {selectedCollaborateur.nom}
              </div>
              <div style={stylesPas.infoItem}>
                <strong>Prénom:</strong> {selectedCollaborateur.prenom}
              </div>
              <div style={stylesPas.infoItem}>
                <strong>Poste:</strong> {selectedCollaborateur.poste.poste}
              </div>
            </div>
          )}

          <div style={stylesPas.uploadContainer}>
            <h4>Ajouter des photos</h4>
            <label style={stylesPas.uploadButton}>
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
              <div style={stylesPas.imagePreviewContainer}>
                {uploadedImages.map((image, index) => (
                  <div key={index} style={stylesPas.imagePreview}>
                    <img
                      src={image.preview}
                      alt={`Preview ${index}`}
                      style={stylesPas.imagePreviewImg}
                    />
                    <button
                      style={stylesPas.removeImageButton}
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

        <div style={stylesPas.rightPanel}>
          {" "}
          {dataCollab && (
            <div
              style={{
                backgroundColor: "#f5f5f5",
                padding: "10px",
                borderRadius: "5px",
                marginBottom: "20px",
                border: "1px solid #ddd",
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: "10px" }}>
                Collaborateur actuel
              </h3>
              <div style={stylesPas.infoItem}>
                <strong>Nom:</strong> {dataCollab.nom}
              </div>
              <div style={stylesPas.infoItem}>
                <strong>Prénom:</strong> {dataCollab.prenom}
              </div>
              <div style={stylesPas.infoItem}>
                <strong>Poste:</strong> {dataCollab.poste?.poste || "N/A"}
              </div>
              <div style={stylesPas.infoItem}>
                <strong>Service:</strong> {dataCollab.service?.service || "N/A"}
              </div>
              {dataCollab.vehicule && (
                <>
                  <div style={stylesPas.infoItem}>
                    <strong>Véhicule:</strong> {dataCollab.vehicule.marque}{" "}
                    {dataCollab.vehicule.modele}
                  </div>
                  <div style={stylesPas.infoItem}>
                    <strong>Matricule:</strong> {dataCollab.vehicule.matricule}
                  </div>
                </>
              )}
            </div>
          )}
          <div style={stylesPas.stepContainer}>
            {currentStep === 1 && (
              <>
                <h3 style={stylesPas.stepTitle}>Documents du véhicule</h3>
                <div style={stylesPas.checkboxGroup}>
                  {getVisibleAttributs(1).map((attr) => {
                    const labels = {
                      carteGrise: "Carte grise",
                      assurance: "Assurance",
                      visiteTechnique: "Visite technique",
                      vignette: "Vignette",
                      carnetCirculationTaxeTonnage:
                        "Carnet circulation/Taxe tonnage",
                      carnetTachygraphe: "Carnet tachygraphe",
                      casque: "Casque",
                      retroviseurAccessoire: "Rétroviseur",
                      deuxBatteriesRechargeables: "2 Batteries rechargeables",
                      deuxChargeurs: "2 Chargeurs",
                      malletteAR: "Mallette AR",
                    };
                    return renderCheckbox(attr, labels[attr] || attr);
                  })}
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h3 style={stylesPas.stepTitle}>Équipements du véhicule</h3>
                <div style={stylesPas.checkboxGroup}>
                  {getVisibleAttributs(2).map((attr) => {
                    const labels = {
                      extincteurs: "Extincteurs",
                      triangleDePanne: "Triangle de panne",
                      cricCleRoue: "Cric/Clé roue",
                      manivelle: "Manivelle",
                      pneuDeSecours: "Pneu de secours",
                      posteRadio: "Poste Radio",
                      gps: "GPS",
                    };
                    return renderCheckbox(attr, labels[attr] || attr);
                  })}
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <h3 style={stylesPas.stepTitle}>État du véhicule</h3>
                <div style={stylesPas.checkboxGroup}>
                  {getVisibleAttributs(3).map((attr) => {
                    const labels = {
                      aucuneFissureDesVitres: "Aucune fissure des vitres",
                      etatDeLaCabine: "État de la cabine",
                      etatDeLaCaisse: "État de la caisse",
                      etatDesPneus: "État des pneus",
                      etatDesBatteries: "État des batteries",
                      etatDesRetroviseurs: "État des rétroviseurs",
                      signalesClignotants: "Signales/Clignotants",
                      feuxArriereFeuxDeStop: "Feux arrière/Feux de stop",
                      etatMoteur: "État moteur",
                      parChocAvantEtArriere: "Par choc avant et arrière",
                      serruresEtVerrouillage: "Serrures et verrouillage",
                      fonctionnementDesVitres: "Fonctionnement des vitres",
                      cableDeSellage: "Câble de sellage",
                      etatDhabillage: "État d'habillage",
                      flexibleDeGonflage: "Flexible de gonflage",
                      etatDeSiege: "État de siège",
                      etatDeCalandre: "État de calandre",
                      etatDeCaisson: "État de caisson",
                      fonctionnementDesFreins: "Fonctionnement des freins",
                      lampes: "Lampes",
                    };
                    return renderCheckbox(attr, labels[attr] || attr);
                  })}
                </div>
              </>
            )}
          </div>
          <div style={stylesPas.buttonGroup}>
            {currentStep > 1 && (
              <button
                style={{ ...stylesPas.actionButton, ...stylesPas.prevButton }}
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Précédent
              </button>
            )}

            {currentStep < 3 ? (
              <button
                style={{ ...stylesPas.actionButton, ...stylesPas.nextButton }}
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

      <div style={stylesPas.footerButtons}>
        

        <button
          style={{ ...stylesPas.actionButton, ...stylesPas.validateButton }}
          onClick={handleSubmit}
          disabled={!selectedCollaborateurId}
        >
          Valider la passation
        </button>
      </div>
    </div>
  );
}
