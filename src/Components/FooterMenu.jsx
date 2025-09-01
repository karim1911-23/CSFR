import React from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Avatar } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
export default function FooterMenu() {
    const navigate = useNavigate();

   function logout() {
     sessionStorage.removeItem("token");
     sessionStorage.removeItem("username");
     sessionStorage.removeItem("email");
     sessionStorage.removeItem("name");
     sessionStorage.removeItem("plainPassword");
     navigate("/login");
   }
  return (
    <div>
      <div
        style={{
          width: "90%",
          display: "flex",
          backgroundColor: "#2a2a2a",
          position: "absolute",
          left: 10,
          bottom: 76,
          height: "50px",
          borderRadius: "5px",
          border: "1px solid white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          color: "white",
        }}
      >
        <Avatar
          style={{ width: "30px", height: "30px" }}
          sx={{ bgcolor: deepOrange[500] }}
        >
          {sessionStorage.getItem("name")}
        </Avatar>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "16px" }}>
            {" "}
            {sessionStorage.getItem("username")}
          </span>
          <span style={{ fontSize: "11px" }}>Admin</span>
        </div>
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "green",
          }}
        ></div>
      </div>
      <button
        style={{
          width: "90%",
          display: "flex",
          position: "absolute",
          left: 10,
          bottom: 16,
          height: "40px",
          borderRadius: "5px",
          border: "1px solid #5f6063",
          color: "white",
          backgroundColor: "#2a1e1e",
        }}
        onClick={logout}
      >
        <LogoutIcon
          style={{
            marginTop: "12px",
            fontSize: "18px",
            marginLeft: "20px",
          }}
        />
        <p
          style={{
            fontSize: "14px",
            marginTop: "8px",
            marginLeft: "20px",
            fontWeight: 500,
          }}
        >
          Deconnexion
        </p>
      </button>
    </div>
  );
}
