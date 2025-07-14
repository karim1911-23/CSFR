import React, { useEffect, useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, Outlet } from "react-router-dom";
import { Avatar } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import Menu from "../Components/Menu";
import Header from "../Components/Header";
import SideBar from "../Components/SideBar";
import FooterMenu from "../Components/FooterMenu";
import FooterSideBare from "../Components/FooterSideBare";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
export default function Dashboard() {
  const [visibile, setvisibile] = useState(true)
 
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
            <Header />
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
              width: visibile ? "5%" : "18%",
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
              {visibile ? <SideBar /> : <Menu />}
            </div>
            {visibile ? <FooterSideBare /> : <FooterMenu />}
            <div
              style={{
                display: "flex",
                position: "absolute",
                left: visibile ? 64 : 230,
                top: 0,
                background: "linear-gradient(to top, #cb0707,#6d2828)",
              }}
            >
              <KeyboardDoubleArrowRightIcon
                onClick={() => setvisibile(!visibile)}
                style={{
                  transform: visibile ? "rotate(0deg)" : "rotate(180deg)",
                  transition: "transform 0.3s ease",
                  fontSize: "28px",
                  cursor: "pointer",
                  color: "white",
                }}
              />
            </div>
          </div>
          <div
            style={{
              backgroundColor: "white",
              width: visibile ? "95%" : "82%",
              height: "100%",
              overflow: "auto",
            }}
            className="scroll-container"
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
