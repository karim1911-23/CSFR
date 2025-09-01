import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CircularProgress from "@mui/material/CircularProgress";
import { useRemorque } from "../../Contexts/RemorqueContexte";
import { themeStyles } from "../../utils/Styles";
import { RemorqueService } from "../../Services/RemorqueService";

export default function TableRemorque() {
  const {
    setDeleteRemorque,
    setShowRemorque,
    setShowRemorqueId,
    setEditRemorque,
    setEditRemorqueId,
    setDeleteRemorqueId,
    clickedRemorque,
    searchRemorque,
  } = useRemorque();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        let res;
        if (searchRemorque && searchRemorque !== "") {
          res = await RemorqueService.search(searchRemorque);
        } else {
          res = await RemorqueService.getAll();
        }
        setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [clickedRemorque, searchRemorque]);

  return (
    <TableContainer
      component={Paper}
      style={{
        ...themeStyles.container,
        height: "365px",
        position: "relative",
      }}
    >
      {/* Overlay de chargement */}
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

      <Table size="small" aria-label="dense table">
        <TableHead>
          <TableRow>
            {[
              "Id",
              "Matricule",
              "Marque",
              "Genre",
              "Tonnage",
              "Propriété",
              "Actions",
            ].map((header) => (
              <TableCell
                key={header}
                align="center"
                style={{
                  ...themeStyles.header,
                  borderBottom: "1px solid white",
                  borderRight: header === "Actions" ? 0 : "1px solid white",
                  width: "30px",
                  height: "10px",
                }}
              >
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length > 0 ? (
            data.map((remorque, index) => (
              <TableRow key={remorque.id}>
                <TableCell align="center">{index + 1}</TableCell>
                <TableCell align="center">{remorque.matricule}</TableCell>
                <TableCell align="center">{remorque.marque}</TableCell>
                <TableCell align="center">{remorque.genre}</TableCell>
                <TableCell align="center">{remorque.tonnage}</TableCell>
                <TableCell align="center">{remorque.propriete}</TableCell>
                <TableCell align="center">
                  <VisibilityIcon
                    onClick={() => {
                      setShowRemorque(true);
                      setShowRemorqueId(remorque.id);
                    }}
                    style={{ margin: "0 3px", cursor: "pointer" }}
                  />
                  <EditIcon
                    onClick={() => {
                      setEditRemorque(true);
                      setEditRemorqueId(remorque.id);
                    }}
                    style={{
                      margin: "0 3px",
                      cursor: "pointer",
                      color: "#4597af",
                    }}
                  />
                  <DeleteIcon
                    onClick={() => {
                      setDeleteRemorque(true);
                      setDeleteRemorqueId(remorque.id);
                    }}
                    style={{ margin: "0 3px", cursor: "pointer", color: "red" }}
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} align="center" style={{ padding: "40px" }}>
                {!loading && "Aucune remorque trouvée"}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
