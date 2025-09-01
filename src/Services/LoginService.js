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
    const res = await axios({
      url: this.urlApi + "auth/login",
      method: "POST",
      data: login,
    });
    return res.data;
  }

  static async registre(registre) {
    const res = await axios({
      url: this.urlApi + "auth/register",
      method: "POST",
      data: registre,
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

  static async update(id, info) {
    const res = await axios({
      url: this.urlApi + `admin/update/${id}`,
      method: "PUT",
      headers: this.getHeader(),
      data: info,
    });
    return res.data;
  }

  static async sendCode(email) {
    const res = await axios({
      url: this.urlApi + `api/admin/verification/send-code?email=${email}`,
      method: "get",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static verifyCode(email, code) {
    const res = axios({
      url:
        this.urlApi +
        `api/admin/verification/verify-code?email=${email}&code=${code}`,
      method: "post",
      headers: this.getHeader(),
    });
    return res.data;
  }
}
