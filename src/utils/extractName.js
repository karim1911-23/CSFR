export function extract(name) {
  const fullName = name;

  // Séparer en deux parties (par espace)
  const [nom, prenom] = fullName.split(" ");

  // Extraire la première lettre de chaque
  const initialNom = nom.charAt(0); // "Q"
  const initialPrenom = prenom.charAt(0); // "K"

  return { nom, prenom, initialNom, initialPrenom };
}
