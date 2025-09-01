import React, { useEffect, useState } from "react";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { ClientService } from "../../Services/ClientService";
import { SuperviseurService } from "../../Services/SuperviseurService";
import { LoginService } from "../../Services/LoginService";
import Select from "react-select";
import CircularProgress from "@mui/material/CircularProgress";
import { useToast } from "../../Contexts/ToastContext";

export default function NewSuperviseur() {
  const { openAdd, setOpenAdd } = useSuperviseur();
  const [clients, setClients] = useState([]);
  const [regionsOptions, setRegionsOptions] = useState([]);
  const [vehiculeOptions, setVehiculeOptions] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedVehicules, setSelectedVehicules] = useState([]);
  const [loading, setLoading] = useState(false);
const { setClicked, clicked } = useSuperviseur();
  const { showHideToast } = useToast();
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    password: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  // Charger la liste des clients + leurs régions + leurs véhicules
  useEffect(() => {
    async function fetchClients() {
      try {
        const data = await ClientService.getAll();
        const options = data.map((c) => ({
          value: c.id,
          label: c.nom,
          regions: c.regions || [],
          vehicules: c.vehicules || [],
        }));
        setClients(options);
      } catch (error) {
        console.error("Erreur chargement clients:", error);
      }
    }
    fetchClients();
  }, []);

  // Mettre à jour régions + véhicules en fonction du client sélectionné
  useEffect(() => {
    if (selectedClient) {
      const client = clients.find((c) => c.value === selectedClient.value);

      // Régions
      if (client && client.regions) {
        setRegionsOptions(
          client.regions.map((r) => ({
            value: r.id,
            label: r.nom || r.region,
          }))
        );
      } else {
        setRegionsOptions([]);
      }
      setSelectedRegions([]);

      // Véhicules
      if (client && client.vehicules) {
        setVehiculeOptions(
          client.vehicules.map((v) => ({
            value: v.id,
            label: v.matricule,
          }))
        );
      } else {
        setVehiculeOptions([]);
      }
      setSelectedVehicules([]);
    }
  }, [selectedClient, clients]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (form.password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      // Superviseur
      const superviseurData = {
        nom: form.nom,
        prenom: form.prenom,
        email: form.email,
        telephone: form.telephone,
        client: selectedClient ? { id: selectedClient.value } : null,
        regions: selectedRegions.map((r) => ({ id: r.value })),
        vehicules: selectedVehicules.map((v) => ({ id: v.value })),
      };

      console.log(superviseurData);

      const res = await SuperviseurService.create(superviseurData);

      // Login
      const loginData = {
        email: form.email,
        password: form.password,
        role: "USER",
        superviseur: { id: res.id },
      };

      await LoginService.registre(loginData);
      setOpenAdd(false);
      showHideToast("Superviseur créé avec succès");
      setClicked(clicked + 1); // Incrémente le compteur pour rafraîchir la liste
    } catch (error) {
      console.error("Erreur création superviseur:", error);
      showHideToast("Erreur lors de la création", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="scroll-container"
      style={{
        width: "700px",
        maxHeight: "95vh",
        padding: "25px 30px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#333",
            fontSize: "1.5rem",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <PersonAddAlt1Icon style={{ color: "#0271e0", fontSize: "32px" }} />
          Ajouter un Superviseur
        </h2>
        <button
          onClick={() => setOpenAdd(false)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#666",
            fontSize: "24px",
          }}
        >
          <CloseIcon />
        </button>
      </div>

      <div
        style={{ borderBottom: "1px solid #eee", marginBottom: "25px" }}
      ></div>

      <form>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {/* Infos personnelles */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Nom</label>
            <input
              name="nom"
              type="text"
              value={form.nom}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>
          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Prénom</label>
            <input
              name="prenom"
              type="text"
              value={form.prenom}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>

          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>

          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Téléphone</label>
            <input
              name="telephone"
              type="text"
              value={form.telephone}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>

          {/* Sélection du client */}
          <div style={{ width: "100%" }}>
            <label>Client</label>
            <Select
              value={selectedClient}
              onChange={(client) => setSelectedClient(client)}
              options={clients}
              placeholder="Sélectionner un client"
              styles={{
                control: (provided) => ({
                  ...provided,
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: "#f9f9f9",
                }),
              }}
            />
          </div>

          {/* Sélection des régions */}
          <div style={{ width: "100%" }}>
            <label>Régions</label>
            <Select
              isMulti
              value={selectedRegions}
              onChange={(regions) => setSelectedRegions(regions || [])}
              options={regionsOptions}
              placeholder="Sélectionner les régions"
              styles={{
                control: (provided) => ({
                  ...provided,
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: "#f9f9f9",
                }),
              }}
            />
          </div>

          {/* Sélection des véhicules */}
          <div style={{ width: "100%" }}>
            <label>Véhicules</label>
            <Select
              isMulti
              value={selectedVehicules}
              onChange={(vehicules) => setSelectedVehicules(vehicules || [])}
              options={vehiculeOptions}
              placeholder="Sélectionner les véhicules du client"
              styles={{
                control: (provided) => ({
                  ...provided,
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: "#f9f9f9",
                }),
              }}
            />
          </div>

          {/* Mots de passe */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Mot de passe</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>
          <div style={{ flex: "1", minWidth: "300px" }}>
            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "14px",
                backgroundColor: "#f9f9f9",
              }}
              required
            />
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            marginTop: "30px",
          }}
        >
          <button
            type="button"
            onClick={() => setOpenAdd(false)}
            style={{
              padding: "10px 20px",
              marginRight: "15px",
              backgroundColor: "transparent",
              color: "#666",
              border: "1px solid #ddd",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            style={{
              padding: "10px 20px",
              backgroundColor: "#0271e0",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {loading ? (
              <>
                <CircularProgress size={20} color="inherit" />
                En cours...
              </>
            ) : (
              <>
                <SaveIcon style={{ fontSize: "20px" }} />
                Sauvegarder
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
