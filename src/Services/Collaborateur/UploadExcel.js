import axios from "axios";

export class UploadExcel {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/generate";
  static async genrate() {
    const response = await axios({
      url: this.urlApi,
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
