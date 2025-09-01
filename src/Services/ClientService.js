import axios from "axios";

export class ClientService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/client/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(superviseur) {
    try {
      const res = await axios({
        url: this.urlApi + "create",
        data: superviseur,
        method: "POST",
        headers: this.getHeader(),
      });
      return res.data;
    } catch (error) {
      throw error;
    }
  }
  static async update(superviseur) {
    console.log("id", superviseur.id);
    const res = await axios({
      url: this.urlApi + "update",
      data: superviseur,
      method: "PUT",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async delete(id) {
    const res = await axios({
      url: this.urlApi + `${id}`,
      method: "DELETE",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      url: this.urlApi + `${id}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAll() {
    const res = await axios({
      url: this.urlApi + "all",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getcount() {
    const res = await axios({
      url: this.urlApi + "count",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getlast3() {
    const res = await axios({
      url: this.urlApi + "last3",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAllH() {
    const res = await axios({
      url: this.urlApi + "allH",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getAllM() {
    const res = await axios({
      url: this.urlApi + "allM",
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async search(query) {
    const res = await axios({
      url: this.urlApi + `search/${query}`,
      method: "GET",
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async uploadImg(file) {
    const formData = new FormData();
    formData.append("file", file); // ou "logo", selon ton backend

    const res = await axios({
      url: process.env.REACT_APP_API_URL + "api/adminuser/files/upload", // adapte le endpoint selon ton API
      method: "POST",
      data: formData,
      headers: {
        ...this.getHeader(), // par ex: authorization
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  }
  static async deleteImg(imgName) {
    const res = await axios({
      url:
        process.env.REACT_APP_API_URL + `api/adminuser/files/delete/${imgName}`, // adapte le endpoint selon ton API
      method: "DELETE",
      headers: this.getHeader(), // par ex: authorization
    });

    return res.data;
  }
}
