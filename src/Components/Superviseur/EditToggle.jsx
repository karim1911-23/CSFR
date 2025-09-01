import React, { useEffect, useState } from "react";
import SaveIcon from "@mui/icons-material/Save";
import CircularProgress from "@mui/material/CircularProgress";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { SuperviseurService } from "../../Services/SuperviseurService";
import { ClientService } from "../../Services/ClientService";
import Select from "react-select";
import { LoginService } from "../../Services/LoginService";
import { useToast } from "../../Contexts/ToastContext";

export default function EditToggle() {
  const { seteditSuperviseur, editSuperviseurId } = useSuperviseur();

  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [regionsOptions, setRegionsOptions] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [vehiculeOptions, setVehiculeOptions] = useState([]);
  const [selectedVehicules, setSelectedVehicules] = useState([]);
  const [superviseur, setSuperviseur] = useState(null);
  const [form, setForm] = useState({
    id: "",
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const { setClicked, clicked } = useSuperviseur();
  const { showHideToast } = useToast();

  /** Charger données superviseur et clients */
  useEffect(() => {
    async function fetchData() {
      try {
        const superviseurData = await SuperviseurService.getById(
          editSuperviseurId
        );
        setSuperviseur(superviseurData);
        console.log("Superviseur chargé:", superviseurData);

        const clientsData = await ClientService.getAll();
        const clientOptions = clientsData.map((c) => ({
          value: c.id,
          label: c.nom,
          regions: c.regions || [],
          vehicules: c.vehicules || [],
        }));
        setClients(clientOptions);

        // Pré-remplir formulaire
        setForm({
          id: superviseurData.id,
          nom: superviseurData.nom,
          prenom: superviseurData.prenom,
          telephone: superviseurData.telephone,
          email: superviseurData.email,
        });

        // Client sélectionné
        if (superviseurData.client) {
          const clientSelect = clientOptions.find(
            (c) => c.value === superviseurData.client.id
          );
          setSelectedClient(clientSelect || null);

          // Régions pré-sélectionnées
          setRegionsOptions(
            clientSelect?.regions.map((r) => ({
              value: r.id,
              label: r.nom,
            })) || []
          );
          setSelectedRegions(
            superviseurData.regions?.map((r) => ({
              value: r.id,
              label: r.nom,
            })) || []
          );

          // Véhicules pré-sélectionnés
          setVehiculeOptions(
            clientSelect?.vehicules.map((v) => ({
              value: v.id,
              label: v.matricule,
            })) || []
          );
          setSelectedVehicules(
            superviseurData.vehicules?.map((v) => ({
              value: v.id,
              label: v.matricule,
            })) || []
          );
        }
      } catch (error) {
        console.error("Erreur chargement données:", error);
      }
    }

    if (editSuperviseurId) fetchData();
  }, [editSuperviseurId]);

  /** Lors du changement de client */
  useEffect(() => {
    if (selectedClient) {
      // Régions du client
      setRegionsOptions(
        selectedClient.regions.map((r) => ({
          value: r.id,
          label: r.nom,
        }))
      );

      // Véhicules du client
      setVehiculeOptions(
        selectedClient.vehicules.map((v) => ({
          value: v.id,
          label: v.matricule,
        }))
      ); // ✅ Ne vide pas si c'est le même client qu'au départ
      if (superviseur && selectedClient.value !== superviseur.client.id) {
        setSelectedRegions([]);
        setSelectedVehicules([]);
      }
    }
  }, [selectedClient]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload = {
        ...form,
        client: selectedClient ? { id: selectedClient.value } : null,
        regions: selectedRegions.map((r) => ({ id: r.value })),
        vehicules: selectedVehicules.map((v) => ({ id: v.value })),
      };

      console.log("Payload envoyé:", payload);

      await SuperviseurService.update(payload);
      await LoginService.update(editSuperviseurId, {
        name: `${form.nom} ${form.prenom}`,
      });

      console.log("Superviseur mis à jour avec succès");
      showHideToast("Superviseur mis à jour avec succès");
      setClicked(clicked + 1); // Incrémente le compteur pour rafraîchir la liste
      seteditSuperviseur(false); // Ferme le mode édition
    } catch (error) {
      console.error("Erreur mise à jour superviseur:", error);
      showHideToast("Erreur lors de la mise à jour", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* NOM */}
        <div>
          <label style={labelStyle}>Nom</label>
          <input
            name="nom"
            style={inputStyle}
            type="text"
            value={form.nom}
            onChange={handleChange}
            required
          />
        </div>

        {/* PRENOM */}
        <div>
          <label style={labelStyle}>Prénom</label>
          <input
            name="prenom"
            style={inputStyle}
            type="text"
            value={form.prenom}
            onChange={handleChange}
            required
          />
        </div>

        {/* TELEPHONE */}
        <div>
          <label style={labelStyle}>Téléphone</label>
          <input
            name="telephone"
            style={inputStyle}
            type="text"
            value={form.telephone}
            onChange={handleChange}
            required
          />
        </div>

        {/* CLIENT */}
        <div>
          <label style={labelStyle}>Client</label>
          <Select
            value={selectedClient}
            onChange={setSelectedClient}
            options={clients}
            placeholder="Sélectionner un client"
            styles={selectStyle}
          />
        </div>

        {/* REGIONS */}
        <div>
          <label style={labelStyle}>Régions</label>
          <Select
            value={selectedRegions}
            onChange={setSelectedRegions}
            options={regionsOptions}
            isMulti
            placeholder="Sélectionner des régions"
            styles={selectStyle}
          />
        </div>

        {/* VEHICULES */}
        <div>
          <label style={labelStyle}>Véhicules</label>
          <Select
            value={selectedVehicules}
            onChange={setSelectedVehicules}
            options={vehiculeOptions}
            isMulti
            placeholder="Sélectionner des véhicules"
            styles={selectStyle}
          />
        </div>
      </div>

      {/* ACTIONS */}
      <div style={footerStyle}>
        <button
          type="button"
          onClick={() => seteditSuperviseur(false)}
          style={cancelBtn}
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          style={saveBtn}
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
    </div>
  );
}

/** Styles */
const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontSize: "14px",
  color: "#555",
  fontWeight: "500",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
  backgroundColor: "#f9f9f9",
};

const selectStyle = {
  control: (provided) => ({
    ...provided,
    minHeight: "40px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  }),
};

const footerStyle = {
  display: "flex",
  justifyContent: "flex-end",
  borderTop: "1px solid #eee",
  paddingTop: "20px",
  marginTop: "30px",
};

const cancelBtn = {
  padding: "10px 20px",
  marginRight: "15px",
  backgroundColor: "transparent",
  color: "#666",
  border: "1px solid #ddd",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500",
};

const saveBtn = {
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
};
