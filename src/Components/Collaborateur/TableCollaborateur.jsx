import React from "react";
import TablePost from "./DataTable/TablePoste";
import TableSite from "./DataTable/TableSite";
import TableDepartement from "./DataTable/TableDepartement";
import TableCategorie from "./DataTable/TableCategorie";
import TableActivite from "./DataTable/TableActivite";
import TableService from "./DataTable/TableService";

export default function TableCollaborateur() {
  return (
    <div
      style={{
        width: "98%",
        margin: "auto",
        display: "flex",
        height:"500px"
      }}
    >
      <div
        style={{
          width: "33%",
          marginRight: "10px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TablePost />
        <TableSite />
      </div>
      <div
        style={{
          width: "33%",
          marginRight: "10px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TableDepartement  />
        <TableCategorie />
      </div>
      <div
        style={{
          width: "33%",
          marginRight: "10px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TableActivite  />
        <TableService />
      </div>
    </div>
  );
}
