import { z } from "zod";

// ✅ Activité
export const signUpSchema = z.object({
  activite: z
    .string({
      required_error: "Ce champ est obligatoire",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Ce champ est obligatoire"),
});

// ✅ Catégorie
export const categorieSchema = z.object({
  categorie: z
    .string({
      required_error: "Ce champ est obligatoire",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Ce champ est obligatoire"),
});

// ✅ Département
export const departementSchema = z.object({
  departement: z
    .string({
      required_error: "Le nom du département est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom du département est requis"),
});

// ✅ Service
export const serviceSchema = z.object({
  service: z
    .string({
      required_error: "Le nom du service est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom du service est requis"),
});

// ✅ Site
export const siteSchema = z.object({
  site: z
    .string({
      required_error: "Le nom du site est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom du site est requis"),
});

// ✅ Poste
export const posteSchema = z.object({
  poste: z
    .string({
      required_error: "Le nom du poste est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom du poste est requis"),
});

// ✅ Marque
export const marqueSchema = z.object({
  marque: z
    .string({
      required_error: "Le nom de la marque est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom de la marque est requis"),
});

// ✅ Modèle
export const modeleSchema = z.object({
  modele: z
    .string({
      required_error: "Le nom du modèle est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le nom du modèle est requis"),
});

// ✅ Type
export const typeSchema = z.object({
  type: z
    .string({
      required_error: "Le type est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le type est requis"),
});

// ✅ Tonnage
export const tonnageSchema = z.object({
  tonnage: z
    .string({
      required_error: "Le tonnage est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le tonnage est requis"),
});

// ✅ Energie
export const energieSchema = z.object({
  energie: z
    .string({
      required_error: "Le type d'énergie est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le type d'énergie est requis"),
});

// ✅ ProprieteCarteGrise
export const proprieteCarteGriseSchema = z.object({
  proprieteCarteGrise: z
    .string({
      required_error: "La propriété de carte grise est requise",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "La propriété de carte grise est requise"),
});

// ✅ LieuArret
export const lieuArretSchema = z.object({
  lieu: z
    .string({
      required_error: "Le lieu d'arrêt est requis",
      invalid_type_error: "Valeur invalide",
    })
    .min(1, "Le lieu d'arrêt est requis"),
});
