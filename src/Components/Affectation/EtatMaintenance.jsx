import React, { useState, useEffect } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import CircularProgress from "@mui/material/CircularProgress";
import { styled } from "@mui/system";
import Pagination from "@mui/material/Pagination";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import { useAffectation } from "../../Contexts/AffectationContexte";
import { Typography } from "@mui/material";
import { AffectationService } from "../../Services/AffectationService";

const Container = styled("div")({
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  width: "1300px",
  margin: "0 auto",
  padding: "20px",
  backgroundColor: "white",
  height: "680px",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  overflow: "auto",
  borderRadius: "3px",
});

const Header = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "16px",
  paddingBottom: "16px",
  borderBottom: "1px solid #e0e0e0",
});

const Title = styled("h2")({
  color: "#2c3e50",
  fontWeight: "600",
  margin: "0",
  fontSize: "24px",
});

const CloseButton = styled("button")({
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "#7f8c8d",
  transition: "color 0.2s",
  "&:hover": {
    color: "#e74c3c",
  },
});

const FilterSection = styled("div")({
  display: "flex",
  gap: "16px",
  marginBottom: "24px",
  flexWrap: "wrap",
  "& > *": {
    flex: "1 1 200px",
  },
});

const CardList = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  minHeight: "600px",
});

const Card = styled("div")({
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  padding: "16px 20px",
  transition: "transform 0.3s, box-shadow 0.3s",
  borderLeft: "4px solid #f39c12",
  width: "100%",
  height: "240px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.12)",
  },
});

const CardHeader = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "12px",
});

const CardTitle = styled("h3")({
  margin: "0",
  color: "#f39c12",
  fontSize: "18px",
  fontWeight: "600",
});

const CardBody = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "16px",
  marginBottom: "12px",
});

const InfoItem = styled("div")({
  marginBottom: "8px",
});

const InfoLabel = styled("span")({
  display: "block",
  fontSize: "20px",
  color: "#7f8c8d",
  marginBottom: "2px",
  fontWeight: "500",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
});

const InfoValue = styled("span")({
  fontSize: "18px",
  fontWeight: "500",
  color: "#2c3e50",
});

const DetailButton = styled("button")({
  backgroundColor: "#f39c12",
  color: "white",
  border: "none",
  borderRadius: "6px",
  padding: "8px 16px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500",
  transition: "all 0.2s",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginLeft: "auto",
  "&:hover": {
    backgroundColor: "#e67e22",
    transform: "translateY(-1px)",
  },
});

const LoadingContainer = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "200px",
});

const StatusBadge = styled("span")(({ status }) => ({
  backgroundColor:
    status === "Terminée"
      ? "#2ecc71"
      : status === "En cours"
      ? "#3498db"
      : "#7f8c8d",
  color: "white",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  fontWeight: "600",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
}));

const PaginationContainer = styled("div")({
  display: "flex",
  justifyContent: "center",
  marginTop: "24px",
});

const EtatMaintenance = () => {
  const [maintenances, setMaintenances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    date: "",
    vehicule: "",
    collaborateur: "",
    status: "all",
  });

  const [vehicules, setVehicules] = useState([]);
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [searchVehicule, setSearchVehicule] = useState("");
  const [searchCollaborateur, setSearchCollaborateur] = useState("");
  const {
    setetatmaintenancedetailsID,
    setetatmaintenancedetails,

    setopenModalmaintenance,
  } = useAffectation();
  const itemsPerPage = 3;
  // Fonction pour formater la date et l'heure
  const formatDateTime = (dateTimeString, timeString) => {
    if (!dateTimeString) return "N/A";

    const date = new Date(dateTimeString);

    // Formater la date en JJ/MM/AAAA
    const formattedDate = date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // Si timeString est fourni, l'utiliser, sinon utiliser l'heure de dateTimeString
    let formattedTime = "";
    if (timeString) {
      formattedTime = timeString;
    } else {
      formattedTime = date.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }

    return `${formattedDate} à ${formattedTime}`;
  };
  useEffect(() => {
    const fetchSelectOptions = async () => {
      try {
        // Simulate API call for vehicles
        const mockVehicules = [
          { id: 1, matricule: "983778A22", marque: "FORD", modele: "4MB0J1" },
          {
            id: 2,
            matricule: "654321B33",
            marque: "MERCEDES",
            modele: "ACTROS",
          },
          { id: 3, matricule: "789123C44", marque: "VOLVO", modele: "FH16" },
          { id: 4, matricule: "456789D55", marque: "SCANIA", modele: "R450" },
        ];

        // Simulate API call for collaborators
        const mockCollaborateurs = [
          { id: 1, nom: "Benqadour", prenom: "Rayan", cin: "BW98737" },
          { id: 2, nom: "Smith", prenom: "John", cin: "US12345" },
          { id: 3, nom: "Dupont", prenom: "Jean", cin: "FR67890" },
          { id: 4, nom: "Garcia", prenom: "Maria", cin: "ES54321" },
        ];

        setTimeout(() => {
          setVehicules(mockVehicules);
          setCollaborateurs(mockCollaborateurs);
        }, 500);
      } catch (err) {
        console.error("Error fetching select options:", err);
      }
    };

    fetchSelectOptions();
  }, []);

  useEffect(() => {
    const fetchMaintenances = async () => {
      try {
        const response = await AffectationService.getAllAffectationM();
        console.log(response);
        setMaintenances(response);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMaintenances();
  }, []);

  const handleClose = () => {
    console.log("Fermer la liste");
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
    setPage(1);
  };

  const handleVehiculeSearchChange = (e) => {
    setSearchVehicule(e.target.value);
  };

  const handleCollaborateurSearchChange = (e) => {
    setSearchCollaborateur(e.target.value);
  };

  const filteredMaintenances = maintenances.filter((maintenance) => {
    const dateMatch =
      filters.date === "" ||
      maintenance.dateIntervention.includes(
        filters.date.split("-").reverse().join("-")
      );

    const vehiculeMatch =
      filters.vehicule === "" ||
      maintenance.vehicule.matricule === filters.vehicule;

    const collaborateurMatch =
      filters.collaborateur === "" ||
      `${maintenance.collaborateur.nom} ${maintenance.collaborateur.prenom}` ===
        filters.collaborateur;

    const statusMatch =
      filters.status === "all" || maintenance.statut === filters.status;

    return dateMatch && vehiculeMatch && collaborateurMatch && statusMatch;
  });

  const paginatedMaintenances = filteredMaintenances.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const pageCount = Math.ceil(filteredMaintenances.length / itemsPerPage);

  const filteredVehicules = vehicules.filter(
    (vehicule) =>
      vehicule.matricule.toLowerCase().includes(searchVehicule.toLowerCase()) ||
      vehicule.marque.toLowerCase().includes(searchVehicule.toLowerCase()) ||
      vehicule.modele.toLowerCase().includes(searchVehicule.toLowerCase())
  );

  const filteredCollaborateurs = collaborateurs.filter(
    (collaborateur) =>
      `${collaborateur.nom} ${collaborateur.prenom}`
        .toLowerCase()
        .includes(searchCollaborateur.toLowerCase()) ||
      collaborateur.cin
        .toLowerCase()
        .includes(searchCollaborateur.toLowerCase())
  );

  if (loading) {
    return (
      <Container
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <LoadingContainer style={{ display: "block" }}>
          <CircularProgress style={{ marginLeft: "70px" }} />
          <Typography>Chargement des données...</Typography>
        </LoadingContainer>
      </Container>
    );
  }

  if (error) {
    return <div>Erreur: {error}</div>;
  }

  return (
    <Container>
      <Header>
        <Title>État des maintenances</Title>
        <CloseButton onClick={() => setopenModalmaintenance(false)}>
          <CancelIcon fontSize="medium" />
        </CloseButton>
      </Header>

      <FilterSection>
        <TextField
          name="date"
          label="Date"
          type="date"
          variant="outlined"
          size="small"
          fullWidth
          value={filters.date}
          onChange={handleFilterChange}
          InputLabelProps={{
            shrink: true,
          }}
        />

        <FormControl fullWidth size="small">
          <InputLabel id="vehicule-select-label">Véhicule</InputLabel>
          <Select
            labelId="vehicule-select-label"
            id="vehicule-select"
            name="vehicule"
            value={filters.vehicule}
            label="Véhicule"
            onChange={handleFilterChange}
            onClose={() => setSearchVehicule("")}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                },
              },
            }}
          >
            <TextField
              placeholder="Rechercher..."
              fullWidth
              size="small"
              value={searchVehicule}
              onChange={handleVehiculeSearchChange}
              onClick={(e) => e.stopPropagation()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ p: 1 }}
            />
            {filteredVehicules.map((vehicule) => (
              <MenuItem key={vehicule.id} value={vehicule.matricule}>
                {vehicule.matricule} - {vehicule.marque} {vehicule.modele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel id="collaborateur-select-label">Technicien</InputLabel>
          <Select
            labelId="collaborateur-select-label"
            id="collaborateur-select"
            name="collaborateur"
            value={filters.collaborateur}
            label="Technicien"
            onChange={handleFilterChange}
            onClose={() => setSearchCollaborateur("")}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                },
              },
            }}
          >
            <TextField
              placeholder="Rechercher..."
              fullWidth
              size="small"
              value={searchCollaborateur}
              onChange={handleCollaborateurSearchChange}
              onClick={(e) => e.stopPropagation()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ p: 1 }}
            />
            {filteredCollaborateurs.map((collaborateur) => (
              <MenuItem
                key={collaborateur.id}
                value={`${collaborateur.nom} ${collaborateur.prenom}`}
              >
                {collaborateur.nom} {collaborateur.prenom} (CIN:{" "}
                {collaborateur.cin})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel id="status-select-label">Statut</InputLabel>
          <Select
            labelId="status-select-label"
            id="status-select"
            name="status"
            value={filters.status}
            label="Statut"
            onChange={handleFilterChange}
          >
            <MenuItem value="all">Tous les statuts</MenuItem>
            <MenuItem value="Planifiée">Planifiée</MenuItem>
            <MenuItem value="En cours">En cours</MenuItem>
            <MenuItem value="Terminée">Terminée</MenuItem>
            <MenuItem value="Annulée">Annulée</MenuItem>
          </Select>
        </FormControl>
      </FilterSection>

      <CardList>
        {paginatedMaintenances.length > 0 ? (
          paginatedMaintenances.map((maintenance) => (
            <Card key={maintenance.id}>
              <CardHeader>
                <CardTitle>
                  Maintenance #{maintenance.id} •{" "}
                  {typeof maintenance.vehicule.marque === "object"
                    ? maintenance.vehicule.marque.marque
                    : maintenance.vehicule.marque}{" "}
                  {typeof maintenance.vehicule.modele === "object"
                    ? maintenance.vehicule.modele.modele
                    : maintenance.vehicule.modele}
                </CardTitle>
                <StatusBadge status={maintenance.statut}>
                  {maintenance.statut}
                </StatusBadge>
              </CardHeader>

              <CardBody>
                <InfoItem>
                  <InfoLabel>Date & Heure</InfoLabel>
                  <InfoValue>
                    {formatDateTime(
                      maintenance.maintenance.dateIntervention,
                      maintenance.maintenance.heureIntervention
                    )}
                  </InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Kilométrage</InfoLabel>
                  <InfoValue>{maintenance.kilometres} km</InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Technicien</InfoLabel>
                  <InfoValue>
                    {maintenance.maintenance.collaborateur.nom}{" "}
                    {maintenance.maintenance.collaborateur.prenom} (CIN:{" "}
                    {maintenance.maintenance.collaborateur.cin})
                  </InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Prestataire</InfoLabel>
                  <InfoValue>{maintenance.maintenance.client.nom}</InfoValue>
                </InfoItem>
              </CardBody>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <DetailButton
                  onClick={() => {
                    setetatmaintenancedetailsID(maintenance.id);
                    setopenModalmaintenance(false);
                    setetatmaintenancedetails(true);
                  }}
                >
                  Consulter plus de détails →
                </DetailButton>
              </div>
            </Card>
          ))
        ) : (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#7f8c8d" }}
          >
            Aucune maintenance trouvée avec les critères sélectionnés
          </div>
        )}
      </CardList>

      {pageCount > 1 && (
        <PaginationContainer>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </PaginationContainer>
      )}
    </Container>
  );
};

export default EtatMaintenance;
