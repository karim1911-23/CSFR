import React from "react";
import LoginForm from "../Components/Login/LoginForm";

export default function Login() {
  return (
    <>
      <div
        style={{
          width: "100%",
          height: "100vh",
          backgroundColor: "#f2efef",
          paddingTop: "30px",
        }}
      >
        <div
          style={{
            width: "50%",
            height: "90%",
            margin: "auto",
            paddingTop: "40px",
          }}
        >
          <div
            style={{
              width: "65%",
              height: "450px",
              backgroundColor: "white",
              margin: "auto",
              border: "1px solid #f0f0f0",
              borderRadius: "15px",
              boxShadow: "0 10px 12px rgba(0, 0, 0, 0.2)",
              borderTop: "4px solid #8f2e2e",
            }}
          >
            <img
              src="../../imgs/logo.png"
              width={180}
              alt="comptoir service"
              style={{
                margin: "auto",
                marginTop: "20px",
                marginBottom: "10px",
              }}
            />
            <hr
              style={{
                width: "70%",
                opacity: "0.2",
                border: "1px solid black",
                margin: "auto",
              }}
            />
            <div
              style={{
                width: "95px",
                paddingLeft: "2px",
                backgroundColor: "white",
                position: "absolute",
                top: 202,
                left: 590,
              }}
            >
              <p style={{ fontSize: "18px" }}>Connexion</p>
            </div>
            {/* <p
              style={{
                textAlign: "center",
                marginTop: "20px",
                fontSize: "32px",
                color: "#7f1313",
                fontWeight: 400,
              }}
            >
              Connexion
            </p>
            <p
              style={{
                textAlign: "center",
                marginTop: "10px",
                fontSize: "20px",
                fontWeight: 100,
              }}
            >
              Acceder a votre espace de travail
            </p> */}
            <div>
              <LoginForm/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
