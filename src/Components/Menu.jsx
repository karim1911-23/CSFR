import React from 'react'
import { NavLink } from 'react-router-dom';
import SpeedIcon from '@mui/icons-material/Speed'; // Dashboard
import AccountCircleIcon from '@mui/icons-material/AccountCircle'; // Profil ou comptes
import SettingsIcon from '@mui/icons-material/Settings'; // Paramètres
import HomeIcon from '@mui/icons-material/Home'; // Accueil
import LogoutIcon from '@mui/icons-material/Logout'; // Déconnexion
import { NavLinkStyle } from '../utils/Styles';
import PeopleIcon from "@mui/icons-material/People";
export default function Menu() {
    const menu = [
      {
        id: 1,
        menu: "Tableau de Bord",
        icon: <SpeedIcon />,
        link: "dashboard",
      },
      { id: 2, menu: "Superviseurs", icon: <PeopleIcon />, link: "account" },
      { id: 3, menu: "Clients", icon: <AccountCircleIcon />, link: "client" },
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
