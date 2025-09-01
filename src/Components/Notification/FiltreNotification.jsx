import React, { useState, useEffect } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Autocomplete,
  Tooltip,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useNotification } from "../../Contexts/NotificationContexte";
import { SuperviseurService } from "../../Services/SuperviseurService";
import { HabillageService } from "../../Services/HabillageService";

const FiltreNotification = () => {
  // États pour filtres
  const [mois, setMois] = useState("");
  const [superviseur, setSuperviseur] = useState("");
  const [matricule, setMatricule] = useState("");

  // États options + loading
  const [superviseurs, setSuperviseurs] = useState([]);
  const [matricules, setMatricules] = useState([]);
  const [loadingSuperviseurs, setLoadingSuperviseurs] = useState(false);
  const [loadingMatricules, setLoadingMatricules] = useState(false);

  const { setMoisS, setsupervS, setMatriculeS } = useNotification();

  const moisOptions = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];

  const chargerSuperviseurs = async (searchTerm = "") => {
    setLoadingSuperviseurs(true);
    try {
      let data = await SuperviseurService.getAll();
      if (searchTerm) {
        data = data.filter((s) =>
          s.nom.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setSuperviseurs(data);
    } catch (error) {
      console.error("Erreur chargement superviseurs:", error);
    } finally {
      setLoadingSuperviseurs(false);
    }
  };

  const chargerMatricules = async (searchTerm = "") => {
    setLoadingMatricules(true);
    try {
      let data = await HabillageService.getMatricules();
      if (searchTerm) {
        data = data.filter((m) =>
          m.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setMatricules(data); // on garde des strings
    } catch (error) {
      console.error("Erreur chargement matricules:", error);
    } finally {
      setLoadingMatricules(false);
    }
  };

  // Mise à jour du contexte mais PAS d'appel search ici
  useEffect(() => {
    setMoisS(mois);
    setsupervS(superviseur); // on envoie l'objet complet
    setMatriculeS(matricule);
  }, [mois, superviseur, matricule]);

  useEffect(() => {
    chargerSuperviseurs();
    chargerMatricules();
  }, []);

  const handleResetFilters = () => {
    setMois("");
    setSuperviseur(null);
    setMatricule(null);
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 1,
        boxShadow: 1,
        alignItems: "center",
      }}
    >
      <FormControl sx={{ minWidth: 120 }} size="small">
        <InputLabel>Mois</InputLabel>
        <Select
          value={mois}
          label="Mois"
          onChange={(e) => setMois(e.target.value)}
        >
          {moisOptions.map((m) => (
            <MenuItem key={m} value={m}>
              {m}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Autocomplete
        sx={{ width: 250 }}
        size="small"
        options={superviseurs}
        getOptionLabel={(option) => option.nom || ""}
        value={superviseur}
        onChange={(_, newValue) => setSuperviseur(newValue)} // ici on met directement l'objet sélectionné
        onInputChange={(_, newInputValue) => chargerSuperviseurs(newInputValue)}
        loading={loadingSuperviseurs}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Superviseur"
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  <SearchIcon color="action" />
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />

      <Autocomplete
        sx={{ width: 250 }}
        size="small"
        options={matricules} // array de strings
        getOptionLabel={(option) => option || ""}
        value={matricule}
        onChange={(_, newValue) => setMatricule(newValue)}
        onInputChange={(_, newInputValue) => chargerMatricules(newInputValue)}
        loading={loadingMatricules}
        isOptionEqualToValue={(option, value) => option === value}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Matricule"
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  <SearchIcon color="action" />
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />

      <Tooltip title="Effacer les filtres">
        <IconButton onClick={handleResetFilters} color="error" size="large">
          <ClearIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default FiltreNotification;
