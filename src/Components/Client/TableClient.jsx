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
import { click } from "@testing-library/user-event/dist/click";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { themeStyles } from "../../utils/Styles";
import { ClientService } from "../../Services/ClientService";
import { useClient } from "../../Contexts/ClientContexte";
export default function TableClient() {
  const {
    setdeleteClient,
    setshowClient,
    setshowClientId,
    seteditClient,
    seteditClientId,
    setdeleteClientId,
    clickedClient,
    searchClient,
  } = useClient();
  function createData(id, logo, nom, telephone, email) {
    return { id, logo, nom, telephone, email };
  }

  const [data, setData] = useState([]);
  async function get() {
    try {
      const res = await ClientService.getAll();
      setData(res);
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    get();
  }, [clickedClient]);

  useEffect(() => {
    async function getSearch(searchClient) {
      try {
        const res = await ClientService.search(searchClient);

        setData(res);
      } catch (error) {
        console.log(error);
      }
      if (!searchClient) {
        get();
      }
    }
    getSearch(searchClient);
  }, [searchClient]);

  const rows = data.map((d) => {
    return createData(d.id, d.logo, d.nom, d.telephone, d.email);
  });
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
              {["Id", "Logo", "Nom", "Telephone", "Email", "Actions"].map(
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
            {rows.map((row, index) => (
              <TableRow
                key={row.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {index + 1}
                </TableCell>
                <TableCell align="center">
                  {row.logo ? (
                    <img
                      src={row.logo}
                      alt="logo"
                      width={50}
                      style={{ borderRadius: 5 }}
                    />
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell align="center">{row.nom}</TableCell>
                <TableCell align="center">{row.telephone}</TableCell>
                <TableCell align="center">{row.email}</TableCell>
                <TableCell align="center">
                  <VisibilityIcon
                    onClick={() => {
                      setshowClient(true);
                      setshowClientId(row.id);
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
                      seteditClient(true);
                      seteditClientId(row.id);
                    }}
                  />
                  <DeleteIcon
                    style={{
                      margin: "0px 3px 0px 3px",
                      color: "red",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setdeleteClient(true);
                      setdeleteClientId(row.id);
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
