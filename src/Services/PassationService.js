import axios from "axios";

export class PassationService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/passation/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(data) {
    const res = await axios({
      method: "POST",
      url: this.urlApi + "add",
      data: data,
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
}
