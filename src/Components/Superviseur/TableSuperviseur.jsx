import React from "react";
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
import { click } from "@testing-library/user-event/dist/click";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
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
  function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
  }

  const rows = [
    createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
    createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
    createData("Eclair", 262, 16.0, 24, 6.0),
    createData("Cupcake", 305, 3.7, 67, 4.3),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
  ];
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
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                <TableCell align="center">{row.calories}</TableCell>
                <TableCell align="center">{row.fat}</TableCell>
                <TableCell align="center">{row.carbs}</TableCell>
                <TableCell align="center">
                  <VisibilityIcon
                    onClick={() => {
                      setshowSuperviseur(true);
                      setshowSuperviseurId(row.name);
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
                      seteditSuperviseurId(row.name);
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
                      setdeleteSuperviseurId(row.name);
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
