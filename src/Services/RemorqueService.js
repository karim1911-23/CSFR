// src/Services/RemorqueService.js
import axios from "axios";

export class RemorqueService {
  static url = process.env.REACT_APP_API_URL + "admin/api/remorque";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(remorque) {
    const res = await axios({
      url: this.url + "/create",
      data: remorque,
      method: "POST",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async update(remorque) {
    const res = await axios({
      url: this.url + "/update",
      data: remorque,
      method: "PUT",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      url: this.url + `/${id}`,
      method: "DELETE",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      url: this.url + `/${id}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      url: this.url + "/all",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getcount() {
    const res = await axios({
      url: this.url + "/count",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async search(keyword) {
    const res = await axios({
      url: this.url + `/search?keyword=${keyword}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
}
