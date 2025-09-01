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
import { DechargeService } from "../../Services/DechargeService";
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
  borderLeft: "4px solid #e74c3c",
  width: "100%",
  height: "220px",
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
  color: "#e74c3c",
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
  backgroundColor: "#e74c3c",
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
    backgroundColor: "#c0392b",
    transform: "translateY(-1px)",
  },
});

const LoadingContainer = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "200px",
});

const StatusBadge = styled("span")(({ active }) => ({
  backgroundColor: active ? "#2ecc71" : "#7f8c8d",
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


const EtatDecharge = () => {
  const [affectations, setAffectations] = useState([]);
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
    setetatdechargedetailsID,
    setetatdechargedetails,
    setopenModaldecharge,
  } = useAffectation();
  
  const itemsPerPage = 3;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const affectationsResponse = await AffectationService.getAllAffectationD();
        const affectationsData = Array.isArray(affectationsResponse) ? 
          affectationsResponse.filter(a => a.typeAffectation === "decharge") : 
          [affectationsResponse].filter(a => a.typeAffectation === "decharge");

        // Extraire les véhicules uniques
        const uniqueVehicules = Array.from(
          new Set(affectationsData.map(a => a.vehicule?.id))
          )
          .filter(id => id !== undefined)
          .map(id => affectationsData.find(a => a.vehicule?.id === id)?.vehicule)
          .filter(v => v !== undefined);

        // Extraire les collaborateurs uniques
        const uniqueCollaborateurs = Array.from(
          new Set(affectationsData.map(a => a.collaborateur?.id))
        )
        .filter(id => id !== undefined)
        .map(id => affectationsData.find(a => a.collaborateur?.id === id)?.collaborateur)
        .filter(c => c !== undefined);

        setAffectations(affectationsData);
        setVehicules(uniqueVehicules);
        setCollaborateurs(uniqueCollaborateurs);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

  const formatDateForComparison = (dateStr) => {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split('-');
    return new Date(`${year}-${month}-${day}`);
  };

  const filteredAffectations = affectations.filter((affectation) => {
    // Filtre par date
    const filterDate = formatDateForComparison(filters.date);
    const affectationDate = formatDateForComparison(affectation.dateAffectation);
    
    const dateMatch = 
      !filterDate || 
      (affectationDate && affectationDate.getTime() === filterDate.getTime());

    // Filtre par véhicule
    const vehiculeMatch =
      !filters.vehicule ||
      affectation.vehicule?.matricule === filters.vehicule;

    // Filtre par collaborateur
    const collaborateurMatch =
      !filters.collaborateur ||
      `${affectation.collaborateur?.nom || ''} ${affectation.collaborateur?.prenom || ''}`.trim() === 
      filters.collaborateur.trim();

    // Filtre par statut
    const statusMatch =
      filters.status === "all" ||
      (filters.status === "active" && affectation.active) ||
      (filters.status === "inactive" && !affectation.active);

    return dateMatch && vehiculeMatch && collaborateurMatch && statusMatch;
  });

  const paginatedAffectations = filteredAffectations.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const pageCount = Math.ceil(filteredAffectations.length / itemsPerPage);

  const filteredVehicules = vehicules.filter(
    (vehicule) =>
      vehicule?.matricule?.toLowerCase().includes(searchVehicule.toLowerCase()) ||
      (vehicule?.marque?.marque?.toLowerCase() || vehicule?.marque?.toLowerCase() || "").includes(
        searchVehicule.toLowerCase()
      ) ||
      (vehicule?.modele?.modele?.toLowerCase() || vehicule?.modele?.toLowerCase() || "").includes(
        searchVehicule.toLowerCase()
      )
  );

  const filteredCollaborateurs = collaborateurs.filter(
    (collaborateur) =>
      `${collaborateur?.nom || ''} ${collaborateur?.prenom || ''}`
        .toLowerCase()
        .includes(searchCollaborateur.toLowerCase()) ||
      (collaborateur?.cin || '')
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
    return (
      <Container>
        <Typography color="error">Erreur: {error}</Typography>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>État des décharges</Title>
        <CloseButton onClick={() => setopenModaldecharge(false)}>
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
          inputProps={{
            max: new Date().toISOString().split('T')[0]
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
              placeholder="Rechercher un véhicule..."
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
              <MenuItem key={vehicule?.id} value={vehicule?.matricule}>
                {vehicule?.matricule} - {vehicule?.marque?.marque || vehicule?.marque}{" "}
                {vehicule?.modele?.modele || vehicule?.modele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel id="vehicule-select-label">Lieu Arret</InputLabel>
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
              placeholder="Rechercher un véhicule..."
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
              <MenuItem key={vehicule?.id} value={vehicule?.matricule}>
                {vehicule?.matricule} - {vehicule?.marque?.marque || vehicule?.marque}{" "}
                {vehicule?.modele?.modele || vehicule?.modele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      

        <FormControl fullWidth size="small">
          <InputLabel id="collaborateur-select-label">Responsable</InputLabel>
          <Select
            labelId="collaborateur-select-label"
            id="collaborateur-select"
            name="collaborateur"
            value={filters.collaborateur}
            label="Collaborateur"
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
              placeholder="Rechercher un collaborateur..."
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
                key={collaborateur?.id}
                value={`${collaborateur?.nom} ${collaborateur?.prenom}`}
              >
                {collaborateur?.nom} {collaborateur?.prenom} (CIN:{" "}
                {collaborateur?.cin})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

       {/* <FormControl fullWidth size="small">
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
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl> */}
      </FilterSection> 

      <CardList>
        {paginatedAffectations.length > 0 ? (
          paginatedAffectations.map((affectation) => (
            <Card key={affectation.id}>
              <CardHeader>
                <CardTitle>
                  Décharge #{affectation.decharge?.id} •{" "}
                  {affectation.vehicule?.marque?.marque || affectation.vehicule?.marque}{" "}
                  {affectation.vehicule?.modele?.modele || affectation.vehicule?.modele}
                </CardTitle>
                {/* <StatusBadge active={affectation.active}>
                  {affectation.active ? "Active" : "Inactive"}
                </StatusBadge> */}
              </CardHeader>

              <CardBody>
                <InfoItem>
                  <InfoLabel>Date & Heure</InfoLabel>
                  <InfoValue>
                    {affectation.dateAffectation} à {affectation.heureDebut}
                  </InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Kilométrage</InfoLabel>
                  <InfoValue>{affectation.kilometres} km</InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Collaborateur</InfoLabel>
                  <InfoValue>
                    {affectation.collaborateur?.nom}{" "}
                    {affectation.collaborateur?.prenom} (CIN:{" "}
                    {affectation.collaborateur?.cin})
                  </InfoValue>
                </InfoItem>

                <InfoItem>
                  <InfoLabel>Lieu d'arrêt</InfoLabel>
                  <InfoValue>
                    {affectation.decharge?.lieuArret?.lieu || "Non spécifié"}
                  </InfoValue>
                </InfoItem>
              </CardBody>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <DetailButton
                  onClick={() => {
                    setetatdechargedetailsID(affectation.id);
                    setopenModaldecharge(false);
                    setetatdechargedetails(true);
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
            Aucune décharge trouvée avec les critères sélectionnés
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

export default EtatDecharge;