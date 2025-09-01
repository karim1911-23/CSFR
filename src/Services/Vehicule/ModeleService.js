import axios from "axios";

export class ModeleService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/modele";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(modele) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "/add",
      data: modele,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(modele) {
    const res = await axios({
      method: "PUT",
      url: this.urlApi + "/edit/" + modele.id,
      data: modele,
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
  static async getcount() {
    const res = await axios({
      method: "GET",
      url: this.urlApi + "/count",
      headers: this.getHeader(),
    });
    return res.data;
  }
}