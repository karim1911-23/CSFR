import axios from "axios";

export class AffectationService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/affectation/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  static async getAllAffectation() {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}all`,
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getAllAffectationD() {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}allD`,
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getAllAffectationM() {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}allM`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async getById(id) {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getByVId(id) {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}v/${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getByCId(id) {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}collab/${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }
  static async getByCIdF(id) {
    const res = await axios({
      method: "GET",
      url: `${AffectationService.urlApi}collabF/${id}`,
      headers: this.getHeader(),
    });
    return res.data;
  }

  static async createAffectation(data, id, idC) {
    const url = idC
      ? `${AffectationService.urlApi}add/${id}/${idC}`
      : `${AffectationService.urlApi}add/${id}`;

    const res = await axios.post(url, data, { headers: this.getHeader() });
    return res.data;
  }
}
