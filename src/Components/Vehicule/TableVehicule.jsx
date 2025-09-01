import React from "react";
import TableMarque from "./DataTable/TableMarque";
import TableModele from "./DataTable/TableModele";
import TableType from "./DataTable/TableType";
import TableTonnage from "./DataTable/TableTonnage";
import TableEnergie from "./DataTable/TableEnergie";
import TableProprieteCarteGrise from "./DataTable/TableProprieteCarteGrise";
import TableLieuArret from "./DataTable/TableLieuArret";

export default function TableVehicule() {
  return (
    <div
      style={{
        width: "98%",
        margin: "auto",
        display: "flex",
        minHeight: "500px",
        gap: "10px"
      }}
    >
      <div
        style={{
          width: "33%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TableMarque />
        <TableModele />
        <TableType />
      </div>
      <div
        style={{
          width: "33%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TableTonnage />
        <TableEnergie />
      </div>
      <div
        style={{
          width: "33%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TableProprieteCarteGrise />
        <TableLieuArret />
      </div>
    </div>
  );
}