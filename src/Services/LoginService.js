import axios from "axios";

export class LoginService {
  static urlApi = process.env.REACT_APP_API_URL;

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async login(login) {
    console.log("====================================");
    console.log(login);
    console.log("====================================");
    const res = await axios({
      url: this.urlApi + "auth/login",
      method: "POST",
      data: login,
    });
    return res.data;
  }

  static async registre(registre) {
    const res = await axios({
      url: this.urlApi + "auth/login",
      method: "POST",
      data: registre,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAllUsers() {
    const res = await axios({
      url: this.urlApi + "admin/get-all-users",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getUserById(id) {
    const res = await axios({
      url: this.urlApi + `admin/get-users/${id}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      url: this.urlApi + `admin/delete/${id}`,
      method: "DELETE",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getProfile() {
    const res = await axios({
      url: this.urlApi + `adminuser/get-profile`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(info) {
    const res = await axios({
      url: this.urlApi + `admin/update`,
      method: "PUT",
      headers: this.getHeader(),
      data: info,
    });
    return res.data;
  }
}
