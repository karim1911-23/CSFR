import React from "react";
import { NavLink } from "react-router-dom";
import SpeedIcon from "@mui/icons-material/Speed"; // Dashboard
import AccountCircleIcon from "@mui/icons-material/AccountCircle"; // Profil ou comptes
import BusinessIcon from "@mui/icons-material/Business";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import CommuteIcon from "@mui/icons-material/Commute";

import { NavLinkStyle } from "../utils/Styles";
import PeopleIcon from "@mui/icons-material/People";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
export default function Menu() {
  const menu = [
    {
      id: 1,
      menu: "Tableau de Bord",
      icon: <SpeedIcon />,
      link: "dashboard",
    },
    { id: 2, menu: "Clients", icon: <BusinessIcon />, link: "client" },
    {
      id: 3,
      menu: "Remorques",
      icon: <AirportShuttleIcon />,
      link: "remorques",
    },
    {
      id: 4,
      menu: "Vehicules",
      icon:  <CommuteIcon />,
      link: "vehicule",
    },
    {
      id: 5,
      menu: "Collaborateurs",
      icon: <SupervisedUserCircleIcon />,
      link: "collaborateurs",
    },
    { id: 6, menu: "Affectation", icon: <SyncAltIcon />, link: "affectation" },
    { id: 7, menu: "Utilisateurs", icon: <PeopleIcon />, link: "account" },
  ];

  return (
    <>
      <div>
        {menu.map((m) => (
          <NavLink
            key={m.id}
            to={"/cs/" + m.link}
            style={({ isActive }) => NavLinkStyle(isActive)}
          >
            <span style={{ fontSize: "22px", marginRight: "16px" }}>
              {m.icon}
            </span>
            <span style={{ fontSize: "18px", fontWeight: 500 }}>{m.menu}</span>
          </NavLink>
        ))}
      </div>
    </>
  );
}
