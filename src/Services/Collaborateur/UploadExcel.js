import axios from "axios";

export class UploadExcel {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/";
  static async genrate() {
    const response = await axios({
      url: this.urlApi + "generate",
      method: "GET",
      responseType: "blob", // Important
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
    return response;
  }
  static async genrateR() {
    const response = await axios({
      url: this.urlApi + "generateRemorque",
      method: "GET",
      responseType: "blob", // Important
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
    return response;
  }
  static async genrateV() {
    const response = await axios({
      url: this.urlApi + "generateVehicule",
      method: "GET",
      responseType: "blob", // Important
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
    return response;
  }
  static async genrateC() {
    const response = await axios({
      url: this.urlApi + "generateCollabolateur",
      method: "GET",
      responseType: "blob", // Important
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
    return response;
  }
}
