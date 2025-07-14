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
