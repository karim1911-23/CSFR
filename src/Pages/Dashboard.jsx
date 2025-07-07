import React from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, Outlet } from "react-router-dom";
import { Avatar } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import Menu from "../Components/Menu";
import Header from "../Components/Header";
export default function Dashboard() {
  return (
    <>
      <div
        style={{
          width: "100%",
          height: "100vh",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "8%",
            display: "flex",
            background: "linear-gradient(to right, #e3e3e3,#c2c2c2)",
            justifyContent: "space-between",
            borderBottom: "1px solid black",
            boxShadow: "0px 10px 16px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div style={{ display: "flex" }}>
            {" "}
            <img
              src="../imgs/logo.png"
              width={75}
              style={{ marginTop: "3px", marginLeft: "30px" }}
            />{" "}
            <div
              style={{
                padding: "3px",
                marginLeft: "2px",
                width: "100px",
              }}
            >
              <p
                style={{
                  fontWeight: 800,
                  fontSize: "13px",
                  marginTop: "3px",
                  marginRight: "6px",
                }}
              >
                COMPTOIR
              </p>{" "}
              <p style={{ fontWeight: 800, fontSize: "13px" }}>SERVICE</p>{" "}
            </div>
          </div>
          <div>
          <Header/>
          </div>
        </div>
        <div
          style={{
            width: "100%",
            height: "92%",
            display: "flex",
          }}
        >
          <div
            style={{
              background: "linear-gradient(to top, #cb0707,#6d2828)",
              width: "18%",
              height: "100%",
              borderRight: "1px solid black",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "100%",
                margin: "auto",
                height: "450px",
                overflow: "auto", // ✅ scroll uniquement si besoin
                marginTop: "10px",
              }}
              className="scroll-container"
            >
              <Menu />
            </div>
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
                K
              </Avatar>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "16px" }}>Qasid Karim</span>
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
            <Link to="/">
              <div
                style={{
                  width: "90%",
                  display: "flex",
                  position: "absolute",
                  left: 10,
                  bottom: 16,
                  height: "40px",
                  borderRadius: "5px",
                  border: "1px solid #9b1717",
                  color: "white",
                  backgroundColor: "#2a1e1e",
                }}
              >
                <LogoutIcon
                  style={{
                    marginTop: "12px",
                    fontSize: "18px",
                    marginLeft: "27px",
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
              </div>
            </Link>
          </div>
          <div
            style={{ backgroundColor: "white", width: "82%", height: "100%" }}
          >
            <div>
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
