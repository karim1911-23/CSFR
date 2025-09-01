import axios from "axios";

export class TypeService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/type";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(type) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "/add",
      data: type,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(type) {
    const res = await axios({
      method: "PUT",
      url: this.urlApi + "/edit/" + type.id,
      data: type,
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