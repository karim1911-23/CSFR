// Login.jsx
import React from "react";
import LoginForm from "../Components/Login/LoginForm";

export default function Login() {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "#f2f5f5",
        paddingTop: "30px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "#ffffff",
          padding: "40px 30px",
          borderRadius: "15px",
          boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
          borderTop: "4px solid #345e5f", // couleur verte/bleue douce
          textAlign: "center",
        }}
      >
        <img
          src="../../imgs/logo.png"
          alt="comptoir service"
          width={180}
          style={{ margin: "0 auto 20px" }}
        />
        <LoginForm />
        <p
          style={{
            fontSize: "12px",
            marginTop: "40px",
            color: "#666",
            userSelect: "none",
          }}
        >
          &copy; {new Date().getFullYear()} Comptoir Service.
        </p>
      </div>
    </div>
  );
}
