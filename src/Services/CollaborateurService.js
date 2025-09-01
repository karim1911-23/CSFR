import axios from "axios";

export class CollaborateurService {
  static urlApi = process.env.REACT_APP_API_URL + "admin/api/collaborateur";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(collab) {
    const res = await axios({
      url: this.urlApi + "/create",
      data: collab,
      method: "POST",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(collab) {
    const res = await axios({
      url: this.urlApi + "/update",
      data: collab,
      method: "PUT",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      url: this.urlApi + `/${id}`,
      method: "DELETE",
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

  static async getcount() {
    const res = await axios({
      url: this.urlApi + "/count",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getcountPoste() {
    const res = await axios({
      url: this.urlApi + "/poste",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getcountSite() {
    const res = await axios({
      url: this.urlApi + "/site",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getcountDepar() {
    const res = await axios({
      url: this.urlApi + "/departement",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getcountService() {
    const res = await axios({
      url: this.urlApi + "/service",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getcountActivite() {
    const res = await axios({
      url: this.urlApi + "/activite",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getcountCategorie() {
    const res = await axios({
      url: this.urlApi + "/categorie",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getlast3() {
    const res = await axios({
      url: this.urlApi + "/last3",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async search(keyword) {
    const response = await axios.get(
      this.urlApi + `/search?keyword=${keyword}`,
      {
        headers: this.getHeader(),
      }
    );
    return response.data;
  }
}
