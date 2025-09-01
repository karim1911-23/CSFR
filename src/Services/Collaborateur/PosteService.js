import axios from "axios";

export class PosteService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/poste/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(poste) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "create",
      data: poste,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(poste) {
    const res = await axios({
      method: "PUT",
      url: this.urlApi + "update",
      data: poste,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      method: "DELETE",
      url: this.urlApi + `${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      method: "GET",
      url: this.urlApi + `${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      method: "GET",
      url: this.urlApi + "all",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getcount() {
    const res = await axios({
      method: "GET",
      url: this.urlApi + "count",
      headers: this.getHeader(),
    });
    return res.data;
  }
}
