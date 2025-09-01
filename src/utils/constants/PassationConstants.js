import axios from "axios";

const now = new Date();
const jour = String(now.getDate()).padStart(2, "0");
const mois = String(now.getMonth() + 1).padStart(2, "0");
const annee = now.getFullYear();
export const dateSimple = `${jour}-${mois}-${annee}`;

const date = new Date();
const heures = String(date.getHours()).padStart(2, "0");
const minutes = String(date.getMinutes()).padStart(2, "0");
const secondes = String(date.getSeconds()).padStart(2, "0");

export const heureComplet = `${heures}:${minutes}:${secondes}`;
export const heureCompletUpload = `${heures}-${minutes}-${secondes}`;

export const optionsParType = {
  CAR: {
    fonction: ["LIVREUR", "VENDEUR"],
    machine: ["PGHFS", "DSHFS", "FDHFS", "DSWHS", "SNACKING", "BPF", "MTMUT"],
    affectation: [
      "DISLOG",
      "CS",
      "KPH",
      "PERSONAL",
      "HFS DIRECT",
      "DISLOG SANTE",
      "ROC",
      "STERIPHAR",
      "GBDIS",
      "AFRICARE",
      "BLS",
      "CHARI",
      "HMI",
      "HP",
    ],
    doc: [
      "carteGrise",
      "assurance",
      "visiteTechnique",
      "vignette",
      "carnetCirculationTaxeTonnage",
      "carnetTachygraphe",
    ],
    equip: [
      "extincteurs",
      "triangleDePanne",
      "cricCleRoue",
      "manivelle",
      "pneuDeSecours",
      "posteRadio",
      "gps",
    ],
    constat: [
      "aucuneFissureDesVitres",
      "etatDeLaCabine",
      "etatDeLaCaisse",
      "etatDesPneus",
      "etatDesBatteries",
      "etatDesRetroviseurs",
      "signalesClignotants",
      "feuxArriereFeuxDeStop",
      "etatMoteur",
      "parChocAvantEtArriere",
      "serruresEtVerrouillage",
      "fonctionnementDesVitres",
      "lampes",
      "etatDhabillage",
    ],
  },
  MOTOR: {
    fonction: ["VENDEUR", "COURSIER", "MERCHANDISER", "DRIVER"],
    machine: ["PGHFS", "FDHFS", "SNACKING", "DSHFS", "BDF"],
    affectation: [
      "DISLOG",
      "DISLOG SANTE",
      "CS",
      "CHARI",
      "ROC",
      "KPH",
      "HMI",
      "HP",
      "HFS DIRECT",
      "STERIPHARMA",
    ],
    doc: [
      "carteGrise",
      "assurance",
      "visiteTechnique",
      "casque",
      "retroviseurAccessoire",
    ],
    equip: ["deuxBatteriesRechargeables", "deuxChargeurs", "malletteAR"],
    constat: [
      "etatDeSiege",
      "etatDeCalandre",
      "etatDeCaisson",
      "etatDesPneus",
      "etatDesBatteries",
      "etatDesRetroviseurs",
      "signalesClignotants",
      "feuxArriereFeuxDeStop",
      "etatMoteur",
      "parChocAvantEtArriere",
      "serruresEtVerrouillage",
      "fonctionnementDesFreins",
      "lampes",
      "etatDhabillage",
    ],
  },
  TRUCK: {
    fonction: ["LIVREUR", "VENDEUR"],
    machine: [
      "PGHFS",
      "FDHFS",
      "SNACKING",
      "DSHFS",
      "DSWHS",
      "PGWHS",
      "FDWHS",
      "BDF",
    ],
    affectation: [
      "HFS DELIVERY",
      "DISLOG SANTE",
      "HFS DIRECT",
      "GBDIS",
      "WHS",
      "STERIPHARMA",
      "EXTERN",
      "CHARI",
      "MT",
    ],
    doc: [
      "carteGrise",
      "assurance",
      "visiteTechnique",
      "vignette",
      "carnetCirculationTaxeTonnage",
      "carnetTachygraphe",
    ],
    equip: [
      "extincteurs",
      "triangleDePanne",
      "cricCleRoue",
      "manivelle",
      "pneuDeSecours",
      "posteRadio",
      "gps",
    ],
    constat: [
      "aucuneFissureDesVitres",
      "etatDeLaCabine",
      "etatDeLaCaisse",
      "etatDesPneus",
      "etatDesBatteries",
      "etatDesRetroviseurs",
      "signalesClignotants",
      "feuxArriereFeuxDeStop",
      "etatMoteur",
      "parChocAvantEtArriere",
      "serruresEtVerrouillage",
      "fonctionnementDesVitres",
      "cableDeSellage",
      "etatDhabillage",
      "flexibleDeGonflage",
    ],
  },
  VAN: {
    // Identique à TRUCK (confirmé)
    fonction: ["LIVREUR", "VENDEUR"],
    machine: [
      "PGHFS",
      "FDHFS",
      "SNACKING",
      "DSHFS",
      "DSWHS",
      "PGWHS",
      "FDWHS",
      "BDF",
    ],
    affectation: [
      "HFS DELIVERY",
      "DISLOG SANTE",
      "HFS DIRECT",
      "GBDIS",
      "WHS",
      "STERIPHARMA",
      "EXTERN",
      "CHARI",
      "MT",
    ],
    doc: [
      "carteGrise",
      "assurance",
      "visiteTechnique",
      "vignette",
      "carnetCirculationTaxeTonnage",
      "carnetTachygraphe",
    ],
    equip: [
      "extincteurs",
      "triangleDePanne",
      "cricCleRoue",
      "manivelle",
      "pneuDeSecours",
      "posteRadio",
      "gps",
    ],
    constat: [
      "aucuneFissureDesVitres",
      "etatDeLaCabine",
      "etatDeLaCaisse",
      "etatDesPneus",
      "etatDesBatteries",
      "etatDesRetroviseurs",
      "signalesClignotants",
      "feuxArriereFeuxDeStop",
      "etatMoteur",
      "parChocAvantEtArriere",
      "serruresEtVerrouillage",
      "fonctionnementDesVitres",
      "cableDeSellage",
      "etatDhabillage",
      "flexibleDeGonflage",
    ],
  },
  OTHERS: {
    // Semi-remorque (identique à TRUCK)
    fonction: ["LIVREUR", "VENDEUR"],
    machine: [
      "PGHFS",
      "FDHFS",
      "SNACKING",
      "DSHFS",
      "DSWHS",
      "PGWHS",
      "FDWHS",
      "BDF",
    ],
    affectation: [
      "HFS DELIVERY",
      "DISLOG SANTE",
      "HFS DIRECT",
      "GBDIS",
      "WHS",
      "STERIPHARMA",
      "EXTERN",
      "CHARI",
      "MT",
    ],
    doc: [
      "carteGrise",
      "assurance",
      "visiteTechnique",
      "vignette",
      "carnetCirculationTaxeTonnage",
      "carnetTachygraphe",
    ],
    equip: [
      "extincteurs",
      "triangleDePanne",
      "cricCleRoue",
      "manivelle",
      "pneuDeSecours",
      "posteRadio",
      "gps",
    ],
    constat: [
      "aucuneFissureDesVitres",
      "etatDeLaCabine",
      "etatDeLaCaisse",
      "etatDesPneus",
      "etatDesBatteries",
      "etatDesRetroviseurs",
      "signalesClignotants",
      "feuxArriereFeuxDeStop",
      "etatMoteur",
      "parChocAvantEtArriere",
      "serruresEtVerrouillage",
      "fonctionnementDesVitres",
      "cableDeSellage",
      "etatDhabillage",
      "flexibleDeGonflage",
    ],
  },
};

export const attributeLabels = {
  // Documentation
  carteGrise: "Carte grise",
  assurance: "Assurance",
  visiteTechnique: "Visite technique",
  vignette: "Vignette",
  carnetCirculationTaxeTonnage: "Carnet circulation/Taxe tonnage",
  carnetTachygraphe: "Carnet tachygraphe",
  casque: "Casque",
  retroviseurAccessoire: "Rétroviseur",

  // Accessoires
  extincteurs: "Extincteurs",
  triangleDePanne: "Triangle de panne",
  cricCleRoue: "Cric/Clé roue",
  manivelle: "Manivelle",
  pneuDeSecours: "Pneu de secours",
  posteRadio: "Poste Radio",
  gps: "GPS",
  deuxBatteriesRechargeables: "2 Batteries rechargeables",
  deuxChargeurs: "2 Chargeurs",
  malletteAR: "Mallette AR",

  // Constatation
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

export const downloadPdfPassation = async (id) => {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}api/admin/pdf/${id}`,
      {
        responseType: "blob", // ⚠️ obligatoire pour un PDF
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`, // optionnel si API sécurisée
        },
      }
    );

    // Crée un URL temporaire
    const fileURL = window.URL.createObjectURL(new Blob([response.data]));

    // Création et déclenchement du téléchargement automatiquement
    const fileLink = document.createElement("a");
    fileLink.href = fileURL;
    fileLink.setAttribute("download", `passation_${id}.pdf`);
    document.body.appendChild(fileLink);
    fileLink.click();
    document.body.removeChild(fileLink);
  } catch (error) {
    console.error("Erreur téléchargement PDF :", error);
  }
};

export const buildImageName = (index, matriculeA, extensions) => {
  const ext = extensions[index];
  if (!ext) return null;
  return `passation_${matriculeA}_${dateSimple}_${heureCompletUpload}_${
    index + 1
  }${ext}`;
};
export const buildImageNameD = (index, matriculeA, extensions) => {
  const ext = extensions[index];
  if (!ext) return null;
  return `decharge_${matriculeA}_${dateSimple}_${heureCompletUpload}_${
    index + 1
  }${ext}`;
};
export const buildImageNameM = (index, matriculeA, extensions) => {
  const ext = extensions[index];
  if (!ext) return null;
  return `maintenance_${matriculeA}_${dateSimple}_${heureCompletUpload}_${
    index + 1
  }${ext}`;
};
