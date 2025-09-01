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
import { useCollaborateur } from "../../Contexts/CollaborateurContext";
import { themeStyles } from "../../utils/Styles";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { useCollaborateurPage } from "../../Contexts/CollaborateurPage";

export default function TableCollaborateur() {
  const {
    setDeleteCollab,
    setShowCollab,
    setShowCollabId,
    setEditCollab,
    setEditCollabId,
    setDeleteCollabId,
    clickedCollab,
    searchCollab,
  } = useCollaborateurPage();

  function createData(id, mat, nom, prenom, cin, ctr) {
    return { id, mat, nom, prenom, cin, ctr };
  }

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        let res;
        res = await CollaborateurService.getAll();
        if (searchCollab !== "") {
          res = await CollaborateurService.search(searchCollab);
        }
        setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [clickedCollab, searchCollab]);

  const rows = data.map((d) => {
    return createData(d.id, d.matricule, d.nom, d.prenom, d.cin, d.ctr);
  });

  return (
    <div>
      <TableContainer
        className="scroll-container"
        component={Paper}
        style={{
          ...themeStyles.container,
          height: "365px",
          position: "relative",
        }}
      >
        {loading ? (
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
        ) : null}

        <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
          <TableHead>
            <TableRow>
              {[
                "Id",
                "Matricule",
                "Nom",
                "Prénom",
                "CIN",
                "CTR",
                "Actions",
              ].map((header) => (
                <TableCell
                  key={header}
                  style={{
                    ...themeStyles.header,
                    borderBottom: "1px solid white",
                    borderRight: header === "Actions" ? 0 : "1px solid white",
                    width: "30px",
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
            {rows.length > 0 ? (
              rows.map((row, index) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {index + 1}
                  </TableCell>
                  <TableCell align="center">{row.mat}</TableCell>
                  <TableCell align="center">{row.nom}</TableCell>
                  <TableCell align="center">{row.prenom}</TableCell>
                  <TableCell align="center">{row.cin}</TableCell>
                  <TableCell align="center">{row.ctr}</TableCell>
                  <TableCell align="center">
                    <VisibilityIcon
                      onClick={() => {
                        setShowCollab(true);
                        setShowCollabId(row.id);
                      }}
                      style={{ margin: "0px 3px", cursor: "pointer" }}
                    />
                    <EditIcon
                      style={{
                        margin: "0px 3px",
                        color: "#4597af",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setEditCollab(true);
                        setEditCollabId(row.id);
                      }}
                    />
                    <DeleteIcon
                      style={{
                        margin: "0px 3px",
                        color: "red",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setDeleteCollab(true);
                        setDeleteCollabId(row.id);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  style={{ padding: "40px" }}
                >
                  {!loading && "Aucune donnée disponible"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
