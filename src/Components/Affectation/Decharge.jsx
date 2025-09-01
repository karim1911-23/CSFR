import React, { useState, useEffect } from "react";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { stylesDech } from "../../utils/Styles";

import { useToast } from "../../Contexts/ToastContext";
import {
  attributeLabels,
  buildImageName,
  buildImageNameD,
  dateSimple,
  heureComplet,
  heureCompletUpload,
  optionsParType,
} from "../../utils/constants/PassationConstants";
import { LieuArretService } from "../../Services/Vehicule/LieuArretService";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { AffectationService } from "../../Services/AffectationService";
import { DechargeService } from "../../Services/DechargeService";
import axios from "axios";

export default function Decharge() {
  const [lieuxArret, setLieuxArret] = useState([]);
  const [responsables, setResponsables] = useState([]);
  const [selectedLieuArret, setSelectedLieuArret] = useState("");
  const [selectedResponsableId, setSelectedResponsableId] = useState("");
  const [selectedResponsable, setSelectedResponsable] = useState(null);
  const [kilometrage, setKilometrage] = useState("");
  const [commentaire, setCommentaire] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [uploadedImages, setUploadedImages] = useState([]);
  const { showHideToast } = useToast();

  const {
    decharge,
    setdecharge,
    idVehicule,
    matriculeA,
    typeVehicule,
    dataCollab,
    attributs,
    setAttributs,
    clicked,
    setclicked,
  } = useAffectation();
  const [affectaion, setAffectation] = useState({
    typeAffectation: "decharge",
    dateAffectation: dateSimple,
    kilometres: "",
    vehicule: { id: idVehicule },
    heureDebut: heureComplet,
    collaborateur: { id: dataCollab.id },
    decharge: { id: null },
  });
  const [lieuSearchTerm, setLieuSearchTerm] = useState("");
  const [lieuDropdownOpen, setLieuDropdownOpen] = useState(false);
  const [respSearchTerm, setRespSearchTerm] = useState("");
  const [respDropdownOpen, setRespDropdownOpen] = useState(false);

  const filteredLieuxArret = lieuxArret.filter((lieu) =>
    lieu.lieu.toLowerCase().includes(lieuSearchTerm.toLowerCase())
  );

  const filteredResponsables = responsables.filter((resp) => {
    const fullName = `${resp.prenom} ${resp.nom}`.toLowerCase();
    return fullName.includes(respSearchTerm.toLowerCase());
  });

  // Charger la liste des lieux d'arrêt et responsables
  useEffect(() => {
    const fetchData = async () => {
      try {
        const lieuxResponse = await LieuArretService.getAll();
        const responsablesResponse = await CollaborateurService.getAll();
        setLieuxArret(lieuxResponse);
        setResponsables(responsablesResponse);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        setLoading(false);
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

  const onClose = () => setdecharge(!decharge);

  const handleSubmit = async () => {
    try {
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
      formData.append("type", "decharge");

      // collabolateur: { id: selectedResponsableId },
      const dechargeData = {
        ...attributs,
        lieuArret: { id: selectedLieuArret },
        commentaire,
        img1: buildImageNameD(0, matriculeA, extensions),
        img2: buildImageNameD(1, matriculeA, extensions),
        img3: buildImageNameD(2, matriculeA, extensions),
        img4: buildImageNameD(3, matriculeA, extensions),
        img5: buildImageNameD(4, matriculeA, extensions),
        img6: buildImageNameD(5, matriculeA, extensions),
        img7: buildImageNameD(6, matriculeA, extensions),
        img8: buildImageNameD(7, matriculeA, extensions),
        img9: buildImageNameD(8, matriculeA, extensions),
        img10: buildImageNameD(9, matriculeA, extensions),
      };

      const updatedAffectation = { ...affectaion, kilometres: kilometrage };

      console.log("Decharge : ", dechargeData);
      console.log("Affectatio : ", updatedAffectation);
      console.log("Affectation : ", updatedAffectation.collaborateur.id);

      const res = await DechargeService.create(
        dechargeData,
        selectedResponsableId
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
        showHideToast("Décharge créée avec succès");
        onClose();
        setclicked(clicked + 1);
      }
    } catch (error) {
      console.error("Erreur lors de la validation:", error);
      showHideToast("Une erreur est survenue lors de la decharge", "error");
    }
  };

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
    <label style={stylesDech.checkboxItem}>
      <input
        type="checkbox"
        style={stylesDech.checkbox}
        checked={attributs[name]}
        onChange={() => handleAttributChange(name)}
      />
      {attributeLabels[name] || name}
    </label>
  );

  return (
    <div style={stylesDech.container}>
      <div style={stylesDech.header}>
        <h2 style={stylesDech.title}>Décharge {typeVehicule}</h2>
        <button style={stylesDech.closeButton} onClick={onClose}>
          ×
        </button>
      </div>

      <div style={stylesDech.mainContent}>
        <div style={stylesDech.leftPanel}>
          <input
            type="number"
            placeholder="Kilométrage"
            style={stylesDech.kilometrageInput}
            value={kilometrage}
            onChange={(e) => setKilometrage(e.target.value)}
          />

          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un lieu d'arrêt..."
              style={stylesDech.selectInput}
              value={
                selectedLieuArret
                  ? lieuxArret.find((l) => l.id === selectedLieuArret)?.lieu
                  : lieuSearchTerm
              }
              onChange={(e) => {
                setLieuSearchTerm(e.target.value);
                setSelectedLieuArret("");
              }}
              onFocus={() => setLieuDropdownOpen(true)}
              onBlur={() => setTimeout(() => setLieuDropdownOpen(false), 200)}
            />

            {lieuDropdownOpen && (
              <div style={stylesDech.dropdownMenu}>
                {loading ? (
                  <div style={stylesDech.dropdownText}>Chargement...</div>
                ) : filteredLieuxArret.length > 0 ? (
                  filteredLieuxArret.map((lieu) => (
                    <div
                      key={lieu.id}
                      style={stylesDech.dropdownItem}
                      onMouseDown={() => {
                        setSelectedLieuArret(lieu.id);
                        setLieuSearchTerm("");
                        setLieuDropdownOpen(false);
                      }}
                    >
                      {lieu.lieu}
                    </div>
                  ))
                ) : (
                  <div style={stylesDech.dropdownText}>Aucun lieu trouvé</div>
                )}
              </div>
            )}
          </div>

          <div style={{ position: "relative", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Rechercher un responsable..."
              style={stylesDech.selectInput}
              value={
                selectedResponsable
                  ? `${selectedResponsable.prenom} ${selectedResponsable.nom}`
                  : respSearchTerm
              }
              onChange={(e) => {
                setRespSearchTerm(e.target.value);
                setSelectedResponsable(null);
                setSelectedResponsableId("");
              }}
              onFocus={() => setRespDropdownOpen(true)}
              onBlur={() => setTimeout(() => setRespDropdownOpen(false), 200)}
            />

            {respDropdownOpen && (
              <div style={stylesDech.dropdownMenu}>
                {loading ? (
                  <div style={stylesDech.dropdownText}>Chargement...</div>
                ) : filteredResponsables.length > 0 ? (
                  filteredResponsables.map((resp) => (
                    <div
                      key={resp.id}
                      style={stylesDech.dropdownItem}
                      onMouseDown={() => {
                        setSelectedResponsable(resp);
                        setSelectedResponsableId(resp.id);
                        setRespSearchTerm("");
                        setRespDropdownOpen(false);
                      }}
                    >
                      {resp.prenom} {resp.nom}
                    </div>
                  ))
                ) : (
                  <div style={stylesDech.dropdownText}>
                    Aucun responsable trouvé
                  </div>
                )}
              </div>
            )}
          </div>

          {selectedResponsable && (
            <div style={stylesDech.infoContainer}>
              <h3>Informations du responsable</h3>
              <div style={stylesDech.infoItem}>
                <strong>Nom:</strong> {selectedResponsable.nom}
              </div>
              <div style={stylesDech.infoItem}>
                <strong>Prénom:</strong> {selectedResponsable.prenom}
              </div>
              <div style={stylesDech.infoItem}>
                <strong>Poste:</strong>{" "}
                {selectedResponsable.poste?.poste || "N/A"}
              </div>
            </div>
          )}

          <textarea
            placeholder="Commentaire..."
            style={stylesDech.commentaireTextarea}
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
          />

          <div style={stylesDech.uploadContainer}>
            <h4>Ajouter des photos</h4>
            <label style={stylesDech.uploadButton}>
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
              <div style={stylesDech.imagePreviewContainer}>
                {uploadedImages.map((image, index) => (
                  <div key={index} style={stylesDech.imagePreview}>
                    <img
                      src={image.preview}
                      alt={`Preview ${index}`}
                      style={stylesDech.imagePreviewImg}
                    />
                    <button
                      style={stylesDech.removeImageButton}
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

        <div style={stylesDech.rightPanel}>
          {dataCollab && (
            <div style={stylesDech.currentCollabContainer}>
              <h3>Collaborateur actuel</h3>
              <div style={stylesDech.infoItem}>
                <strong>Nom:</strong> {dataCollab.nom}
              </div>
              <div style={stylesDech.infoItem}>
                <strong>Prénom:</strong> {dataCollab.prenom}
              </div>
              <div style={stylesDech.infoItem}>
                <strong>Poste:</strong> {dataCollab.poste?.poste || "N/A"}
              </div>
              <div style={stylesDech.infoItem}>
                <strong>Service:</strong> {dataCollab.service?.service || "N/A"}
              </div>
              {dataCollab.vehicule && (
                <>
                  <div style={stylesDech.infoItem}>
                    <strong>Véhicule:</strong> {dataCollab.vehicule.marque}{" "}
                    {dataCollab.vehicule.modele}
                  </div>
                  <div style={stylesDech.infoItem}>
                    <strong>Matricule:</strong> {dataCollab.vehicule.matricule}
                  </div>
                </>
              )}
            </div>
          )}

          <div style={stylesDech.stepContainer}>
            {currentStep === 1 && (
              <>
                <h3 style={stylesDech.stepTitle}>Documents du véhicule</h3>
                <div style={stylesDech.checkboxGroup}>
                  {getVisibleAttributs(1).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h3 style={stylesDech.stepTitle}>Équipements du véhicule</h3>
                <div style={stylesDech.checkboxGroup}>
                  {getVisibleAttributs(2).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <h3 style={stylesDech.stepTitle}>État du véhicule</h3>
                <div style={stylesDech.checkboxGroup}>
                  {getVisibleAttributs(3).map((attr) => renderCheckbox(attr))}
                </div>
              </>
            )}
          </div>

          <div style={stylesDech.buttonGroup}>
            {currentStep > 1 && (
              <button
                style={{ ...stylesDech.actionButton, ...stylesDech.prevButton }}
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Précédent
              </button>
            )}

            {currentStep < 3 ? (
              <button
                style={{ ...stylesDech.actionButton, ...stylesDech.nextButton }}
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

      <div style={stylesDech.footerButtons}>
       
        <button
          style={{ ...stylesDech.actionButton, ...stylesDech.validateButton }}
          onClick={handleSubmit}
          disabled={
            !selectedLieuArret || !selectedResponsableId || !kilometrage
          }
        >
          Valider la décharge
        </button>
      </div>
    </div>
  );
}
