import axios from "axios";

export class VehiculeService {
  static urlApi = process.env.REACT_APP_API_URL + "api/admin/vehicule/";

  static getHeader() {
    const token = sessionStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  // ✅ Obtenir tous les véhicules (actifs)
  static async getAll() {
    const response = await axios.get(this.urlApi + "all", {
      headers: this.getHeader(),
    });
    return response.data;
  }
  static async getcount() {
    const response = await axios.get(this.urlApi + "count", {
      headers: this.getHeader(),
    });
    return response.data;
  }
  static async getlast3() {
    const response = await axios.get(this.urlApi + "last3", {
      headers: this.getHeader(),
    });
    return response.data;
  }
  static async getType(type) {
    const response = await axios.get(this.urlApi + `act/${type}`, {
      headers: this.getHeader(),
    });
    return response.data;
  }

  // ✅ Obtenir un véhicule par ID
  static async getById(id) {
    const response = await axios.get(this.urlApi + `${id}`, {
      headers: this.getHeader(),
    });
    return response.data;
  }

  // ✅ Ajouter un nouveau véhicule
  static async create(data) {
    try {
      const response = await axios.post(this.urlApi + "create", data, {
        headers: this.getHeader(),
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // ✅ Modifier un véhicule existant
  static async update(data) {
    const response = await axios.put(this.urlApi + "update", data, {
      headers: this.getHeader(),
      method: "PUT",
    });
    return response.data;
  }

  // ✅ Supprimer (désactiver) un véhicule
  static async delete(id) {
    console.log("ID à supprimer :", id); // Log de l'ID
    
    const response = await axios.delete(this.urlApi + `${id}`, {
      headers: this.getHeader(),
    });
    return response.data;
  }

  static async search({
    search = null,
    typeVehicule = null,
    energieId = null,
    marqueId = null,
    tonnageId = null,
    modeleId = null,
    proprieteId = null,
    typeId = null,
    isActive = null,
  } = {}) {
    const params = {
      search,
      typeVehicule,
      energieId,
      marqueId,
      tonnageId,
      modeleId,
      proprieteId,
      typeId,
      isActive,
    };

    const response = await axios.get(this.urlApi + "search", {
      headers: this.getHeader(),
      params,
      method: "GET",
    });

    return response.data;
  }

  static async getMarque() {
    const response = await axios.get(this.urlApi + "marque", {
      headers: this.getHeader(),
    });
    return response.data;
  }

  static async getModele() {
    const response = await axios.get(this.urlApi + "modele", {
      headers: this.getHeader(),
    });
    return response.data;
  }
  static async getEnergie() {
    const response = await axios.get(this.urlApi + "energie", {
      headers: this.getHeader(),
    });
    return response.data;
  }
  static async getTypeV() {
    const response = await axios.get(this.urlApi + "type", {
      headers: this.getHeader(),
    });
    return response.data;
  }
}
