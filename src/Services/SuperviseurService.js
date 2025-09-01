import axios from "axios";

export class SuperviseurService {
  static urlApi = process.env.REACT_APP_API_URL + "api/adminuser/superviseur";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      "Content-Type": "application/json",
    };
  }

  static async create(superviseur) {
    const res = await axios({
      url: this.urlApi + "/create",
      data: superviseur,
      method: "POST",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(superviseur) {
    const res = await axios({
      url: this.urlApi + "/update",
      data: superviseur,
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
}
