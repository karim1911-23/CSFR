import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CircularProgress from "@mui/material/CircularProgress";
import { VehiculeService } from "../../Services/VehiculeService";
import { useVehiculePage } from "../../Contexts/VehiculePageContexte";
import { themeStyles } from "../../utils/Styles";

export default function TableVehicule() {
  const {
    setShowVehicule,
    setVehiculeId,
    setEditVehicule,
    setEditVehiculeId,
    setDeleteVehicule,
    clickedvehicule,
    setDeleteVehiculeId,
    searchvehicule,
  } = useVehiculePage();

  const [vehicules, setVehicules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        if (!searchvehicule) {
          const data = await VehiculeService.getAll();
          setVehicules(data);
          return;
        }
        const data = await VehiculeService.search({ search: searchvehicule });
        setVehicules(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [clickedvehicule, searchvehicule]);

  // Fonction pour vérifier si une ligne a des valeurs vides
  const hasEmptyValues = (vehicule) => {
    return (
      !vehicule.matricule ||
      !vehicule.ww ||
      !vehicule.numeroChasse ||
      !vehicule.typeVehicule ||
      !vehicule.marque?.marque
    );
  };

  return (
    <TableContainer
      component={Paper}
      style={{
        ...themeStyles.container,
        height: "400px",
        position: "relative",
      }}
    >
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            zIndex: 1,
          }}
        >
          <CircularProgress />
        </div>
      )}

      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            {[
              { header: "ID", width: "50px" },
              { header: "Matricule", width: "100px" },
              { header: "WW", width: "80px" },
              { header: "N Châsse", width: "120px" },
              { header: "Type", width: "100px" },
              { header: "Marque", width: "100px" },
              { header: "Actions", width: "120px" },
            ].map(({ header, width }) => (
              <TableCell
                key={header}
                style={{
                  ...themeStyles.header,
                  borderBottom: "1px solid white",
                  borderRight: header === "Actions" ? 0 : "1px solid white",
                  width: width,
                  height: "10px",
                }}
                align="center"
              >
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {vehicules.length > 0 ? (
            vehicules.map((v, index) => {
              const isEmptyRow = hasEmptyValues(v);
              return (
                <TableRow
                  key={v.id}
                  style={{
                    backgroundColor: isEmptyRow ? "#FFF3E0" : "inherit",
                    "&:hover": {
                      backgroundColor: isEmptyRow ? "#FFE0B2" : "#f5f5f5",
                    },
                  }}
                >
                  <TableCell align="center" style={{ width: "50px" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell align="center" style={{ width: "100px" }}>
                    {v.matricule || <span style={{ color: "red" }}>—</span>}
                  </TableCell>
                  <TableCell align="center" style={{ width: "80px" }}>
                    {v.ww || <span style={{ color: "red" }}>—</span>}
                  </TableCell>
                  <TableCell align="center" style={{ width: "120px" }}>
                    {v.numeroChasse || <span style={{ color: "red" }}>—</span>}
                  </TableCell>
                  <TableCell align="center" style={{ width: "100px" }}>
                    {v.typeVehicule || <span style={{ color: "red" }}>—</span>}
                  </TableCell>
                  <TableCell align="center" style={{ width: "100px" }}>
                    {v.marque?.marque || (
                      <span style={{ color: "red" }}>—</span>
                    )}
                  </TableCell>
                  <TableCell align="center" style={{ width: "120px" }}>
                    <VisibilityIcon
                      onClick={() => {
                        setVehiculeId(v.id);
                        setShowVehicule(true);
                      }}
                      style={{ cursor: "pointer", margin: "0 5px" }}
                    />
                    <EditIcon
                      onClick={() => {
                        setEditVehiculeId(v.id);
                        setEditVehicule(true);
                      }}
                      style={{
                        cursor: "pointer",
                        margin: "0 5px",
                        color: "#1976d2",
                      }}
                    />
                    <DeleteIcon
                      onClick={() => {
                        setDeleteVehiculeId(v.id);
                        setDeleteVehicule(true);
                      }}
                      style={{
                        cursor: "pointer",
                        margin: "0 5px",
                        color: "red",
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={7} align="center" style={{ padding: "40px" }}>
                {!loading && "Aucun véhicule trouvé"}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
