import axios from "axios";

export class MaintenanaceService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/maintenance/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async create(data, clientId, collaborateurId, lieuArretId) {
    console.log(
      `Calling API with clientId: ${clientId}, collaborateurId: ${collaborateurId}, lieuArretId: ${lieuArretId}`
    );

    if (clientId && collaborateurId && lieuArretId) {
      const res = await axios({
        method: "POST",
        url: `${this.urlApi}add/${clientId}/${collaborateurId}/${lieuArretId}`,
        data: data,
        headers: this.getHeader(),
      });
      return res.data;
    } else {
      console.error("Missing IDs:", { clientId, collaborateurId, lieuArretId });
      throw new Error("Client, Collaborateur, or LieuArret ID is missing");
    }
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
