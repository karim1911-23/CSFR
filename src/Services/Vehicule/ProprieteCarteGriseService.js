import axios from "axios";

export class ProprieteCarteGriseService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/propriete-carte-grise";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(proprieteCarteGrise) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "/add",
      data: proprieteCarteGrise,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(proprieteCarteGrise) {
    const res = await axios({
      method: "PUT",
      url: this.urlApi + "/edit/" + proprieteCarteGrise.id,
      data: proprieteCarteGrise,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      method: "DELETE",
      url: this.urlApi + `/delete/${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      method: "GET",
      url: this.urlApi + `/${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      method: "GET",
      url: this.urlApi + "/all",
      headers: this.getHeader(),
    });
    return res.data;
  }
}