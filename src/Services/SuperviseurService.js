import axios from "axios";

export class SuperviseurService {
  static urlApi = process.env.apiUrl + "admin/api/superviseur";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(superviseur) {
    const res = await axios({
      url: this.url + "/create",
      data: superviseur,
      method: "POST",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(superviseur) {
    const res = await axios({
      url: this.url + "/update",
      data: superviseur,
      method: "PUT",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      url: this.url + `/${id}`,
      data: superviseur,
      method: "DELETE",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      url: this.url + `/${id}`,
      data: superviseur,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      url: this.url + "/all",
      data: superviseur,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
}
