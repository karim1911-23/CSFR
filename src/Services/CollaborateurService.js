export class CollaborateurService {
  static urlApi = process.env.REACT_APP_API_URL;

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  
}