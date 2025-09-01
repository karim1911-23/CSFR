import React, { useState, useEffect } from "react";
import { stylesHeaderAffectation } from "../../utils/Styles";
import { VehiculeService } from "../../Services/VehiculeService";
import { useAffectation } from "../../Contexts/AffectationContexte";

const Header = () => {
  const [matricules, setMatricules] = useState([]);
  const [selectedMatricule, setSelectedMatricule] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { setidVehicule, openmodalAffectation, setopenmodalAffectation } =
    useAffectation(); // <-- On récupère la fonction du context

  useEffect(() => {
    const fetchMatricules = async () => {
      try {
        const response = await VehiculeService.getAll();
        setMatricules(response);
        setLoading(false);
      } catch (err) {
        console.error("Erreur API:", err);
        setLoading(false);
      }
    };

    fetchMatricules();
  }, []);

  const filteredMatricules = matricules.filter((matricule) =>
    matricule.matricule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Quand on sélectionne un matricule
  const handleSelectMatricule = (matricule) => {
    setSelectedMatricule(matricule);
    setidVehicule(matricule.id); // <-- On envoie l'ID du véhicule dans le context
    setSearchTerm("");
    setDropdownOpen(false);
    console.log(
      "Véhicule sélectionné:",
      matricule.matricule,
      "ID:",
      matricule.id
    );
  };

  return (
    <header style={stylesHeaderAffectation.headerContainer}>
      <div style={stylesHeaderAffectation.headerContent}>
        {/* Section recherche matricule */}
        <div style={stylesHeaderAffectation.searchSection}>
          <div style={stylesHeaderAffectation.searchInputContainer}>
            <input
              type="text"
              placeholder="Rechercher matricule..."
              style={{
                ...stylesHeaderAffectation.searchInput,
                ...(dropdownOpen
                  ? stylesHeaderAffectation.searchInputFocus
                  : {}),
              }}
              value={
                selectedMatricule ? selectedMatricule.matricule : searchTerm
              }
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedMatricule(null);
              }}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
            />
            <button style={stylesHeaderAffectation.searchButton}>🔍</button>

            {dropdownOpen && (
              <div style={stylesHeaderAffectation.dropdownMenu}>
                {loading ? (
                  <div style={stylesHeaderAffectation.dropdownText}>
                    Chargement...
                  </div>
                ) : filteredMatricules.length > 0 ? (
                  filteredMatricules.map((matricule) => (
                    <div
                      key={matricule.id}
                      style={stylesHeaderAffectation.dropdownItem}
                      onMouseEnter={(e) =>
                        (e.target.style.backgroundColor =
                          stylesHeaderAffectation.dropdownItemHover.backgroundColor)
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.backgroundColor = "")
                      }
                      onMouseDown={() => handleSelectMatricule(matricule)}
                    >
                      {matricule.matricule}
                    </div>
                  ))
                ) : (
                  <div style={stylesHeaderAffectation.dropdownText}>
                    Aucun matricule trouvé
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bouton État des affectations */}
        <button
          style={stylesHeaderAffectation.reportButton}
          onClick={() => {
            setopenmodalAffectation(true);
          }}
        >
          📊 État des affectations
        </button>
      </div>
    </header>
  );
};

export default Header;
