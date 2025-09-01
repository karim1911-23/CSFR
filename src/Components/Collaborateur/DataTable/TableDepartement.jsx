import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useCollaborateur } from "../../../Contexts/CollaborateurContext";
import { DepartementService } from "../../../Services/Collaborateur/DepartementService";
function createData(id, depart) {
  return { id, depart };
}


export default function TableDepartement() {
  const {
    setidDeleteDepartement,
    setopenEditDepartement,
    setidEditDepartement,
    setopenDeleteDepartement,
    clicked,
  } = useCollaborateur();
    const [activites, setActivites] = React.useState([]);

    React.useEffect(() => {
      async function getAll() {
        try {
          const res = await DepartementService.getAll();
          setActivites(res);
        } catch (error) {}
      }
      getAll();
    }, [clicked]);

    const rows = activites.map((a) => {
      return createData(a.id, a.departement);
    });

  return (
    <>
      <div
        style={{
          width: "170px",
          backgroundColor: "#1e293b",
          borderBottom: "1px solid white",
          borderTopRightRadius: "20px",
        }}
      >
        <p style={{ fontSize: "20px", marginLeft: "5px", color: "white" }}>
          Departement
        </p>
      </div>
      <TableContainer
        component={Paper}
        style={{
          marginBottom: "30px",
          overflow: "auto",
          height: 200,
          borderRadius: 0,

          boxShadow: "0px 15px 12px rgba(0, 0, 0, 0.2)",
        }}
        className="scroll-container"
      >
        <Table
          sx={{ minWidth: 300, maxHeight: 320 }}
          size="small"
          aria-label="a dense table"
        >
          <TableHead>
            <TableRow>
              <TableCell
                style={{
                  width: "5%",
                  color: "white",
                  backgroundColor: "#1e293b",
                  borderRight: "1px solid white",
                }}
              >
                Id
              </TableCell>
              <TableCell
                align="center"
                style={{
                  width: "55%",
                  color: "white",
                  backgroundColor: "#1e293b",
                  borderRight: "1px solid white",
                }}
              >
                Departement
              </TableCell>
              <TableCell
                align="center"
                style={{
                  width: "40%",
                  backgroundColor: "#1e293b",
                  color: "white",
                }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={index}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell style={{ width: "5%" }}>{index + 1}</TableCell>
                <TableCell align="center" style={{ width: "45%" }}>
                  {row.depart}
                </TableCell>
                <TableCell align="center" style={{ width: "50%" }}>
                  <EditIcon
                    onClick={() => {
                      setopenEditDepartement(true);
                      setidEditDepartement(row.id);
                    }}
                    style={{
                      margin: "0px 3px 0px 3px",
                      color: "#4597af",
                      cursor: "pointer",
                    }}
                  />
                  <DeleteIcon
                    onClick={() => {
                      setopenDeleteDepartement(true);
                      setidDeleteDepartement(row.id);
                    }}
                    style={{
                      margin: "0px 3px 0px 3px",
                      color: "red",
                      cursor: "pointer",
                    }}
                  />{" "}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
