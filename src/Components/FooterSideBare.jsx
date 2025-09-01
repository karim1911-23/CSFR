import React from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Avatar } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
export default function FooterSideBare() {
    const navigate = useNavigate();

  function logout(){
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("username")
    sessionStorage.removeItem("email")
    sessionStorage.removeItem("name")
    sessionStorage.removeItem("plainPassword");
    navigate("/login")
  }
  return (
    <div>
      <div
        style={{
          position: "absolute",
          left: 8,
          bottom: 76,
          height: "50px",
          borderRadius: "5px",
          color: "white",
          padding: "5px",
        }}
      >
        <Avatar
          style={{
            width: "30px",
            height: "30px",
            marginTop: "4px",
            marginRight: "2px",
          }}
          sx={{ bgcolor: deepOrange[500] }}
        >
          {sessionStorage.getItem("name")}
        </Avatar>
      </div>
      <button
        style={{
          display: "flex",
          position: "absolute",
          left: 10,
          bottom: 16,
          height: "40px",
          borderRadius: "5px",
          color: "white",
        }}
        onClick={logout}
      >
        <LogoutIcon
          style={{
            marginTop: "12px",
            fontSize: "24px",
            marginLeft: "6px",
          }}
        />
      </button>
    </div>
  );
}
