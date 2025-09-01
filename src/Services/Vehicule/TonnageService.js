import axios from "axios";

export class TonnageService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/tonnage";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(tonnage) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "/add",
      data: tonnage,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(tonnage) {
    const res = await axios({
      method: "PUT",
      url: this.urlApi + "/edit/" + tonnage.id,
      data: tonnage,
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