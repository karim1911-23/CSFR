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
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { SuperviseurService } from "../../Services/SuperviseurService";
import { themeStyles } from "../../utils/Styles";

export default function TableSuperviseur() {
  const {
    setdeleteSuperviseur,
    setdeleteSuperviseurId,
    seteditSuperviseur,
    seteditSuperviseurId,
    setshowSuperviseur,
    setshowSuperviseurId,
  } = useSuperviseur();
  const [superviseurs, setSuperviseurs] = useState([]);
  const { setClicked, clicked } = useSuperviseur();
  useEffect(() => {
    SuperviseurService.getAll()
      .then((data) => {
        setSuperviseurs(data);
      })
      .catch((error) => {
        console.error("Error fetching superviseurs:", error);
      });
  }, [clicked]);

  return (
    <div>
      <TableContainer
        className="scroll-container"
        component={Paper}
        style={{ ...themeStyles.container, height: "365px" }}
      >
        <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
          <TableHead>
            <TableRow>
              {["Nom", "Prenom", "Telephone", "Habillage", "Actions"].map(
                (header) => (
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
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {superviseurs.map((superviseur) => (
              <TableRow
                key={superviseur.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {superviseur.nom}
                </TableCell>
                <TableCell align="center">{superviseur.prenom}</TableCell>
                <TableCell align="center">{superviseur.telephone}</TableCell>
                <TableCell align="center">
                  {superviseur.vehicules?.map((v) => v.matricule).join(", ")}
                </TableCell>
                <TableCell align="center">
                  <VisibilityIcon
                    onClick={() => {
                      setshowSuperviseur(true);
                      setshowSuperviseurId(superviseur.id);
                    }}
                    style={{ margin: "0px 3px 0px 3px", cursor: "pointer" }}
                  />
                  <EditIcon
                    style={{
                      margin: "0px 3px 0px 3px",
                      color: "#4597af",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      seteditSuperviseur(true);
                      seteditSuperviseurId(superviseur.id);
                    }}
                  />
                  <DeleteIcon
                    style={{
                      margin: "0px 3px 0px 3px",
                      color: "red",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setdeleteSuperviseur(true);
                      setdeleteSuperviseurId(superviseur.id);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
