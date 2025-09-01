import axios from "axios";

export class HabillageService {
  static urlApi = process.env.REACT_APP_API_URL + "api/adminuser/habillage";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(habillage) {
    const res = await axios({
      url: this.urlApi + "/create",
      data: habillage,
      method: "POST",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      url: this.urlApi + `/${id}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      url: this.urlApi + "/all",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getBySuperviseurId(superviseurId) {
    const res = await axios({
      url: this.urlApi + `/super/${superviseurId}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getMatricules() {
    const res = await axios({
      url: this.urlApi + `/matricules`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async search({ mois = null, matricule = null, superviseur = null }) {
    // On prend directement les valeurs simples
    const superviseur_id = superviseur ? superviseur.id : null;
    const matriculeStr =
      typeof matricule === "object" ? matricule.code : matricule;

    const res = await axios({
      url: this.urlApi + "/search",
      method: "GET",
      headers: this.getHeader(),
      params: {
        mois: mois || null,
        matricule: matriculeStr || null,
        superviseur_id: superviseur_id || null,
      },
    });

    return res.data;
  }
}
