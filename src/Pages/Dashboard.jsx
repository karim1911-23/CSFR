import React, { useEffect, useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, Outlet } from "react-router-dom";
import { Avatar, Box, Tab, Tabs } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import Menu from "../Components/Menu";
import Header from "../Components/Header";
import SideBar from "../Components/SideBar";
import FooterMenu from "../Components/FooterMenu";
import FooterSideBare from "../Components/FooterSideBare";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import { useDashboard } from "../Contexts/DashboardContext";
export default function Dashboard() {
  const [visibile, setvisibile] = useState(true);
  const { valueT, setValueT, tabs } = useDashboard();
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
            background: "linear-gradient(to right, #ffffff, #f5f5f5)",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #e0e0e0",
            boxShadow: "0 4px 6px -2px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <img
              src="../imgs/logo.png"
              width={75}
              style={{ marginTop: "3px", marginLeft: "30px" }}
              alt="Logo"
            />
            <div
              style={{
                padding: "3px",
                marginLeft: "15px",
                width: "100px",
              }}
            >
              <p
                style={{
                  fontWeight: 800,
                  fontSize: "13px",
                  margin: "0",
                  color: "#333",
                }}
              >
                COMPTOIR
              </p>
              <p
                style={{
                  fontWeight: 800,
                  fontSize: "13px",
                  margin: "0",
                  color: "#333",
                }}
              >
                SERVICE
              </p>
            </div>
          </div>
          <div>
            <Box
              sx={{
                visibility: tabs ? "visible" : "hidden",
                borderRadius: "5px",
                width: "100%",
                bgcolor: "#E0E0E0",
                color: "black",
                padding: "2px",
              }}
            >
              <Tabs
                value={valueT}
                onChange={(event, newValue) => {
                  setValueT(newValue);
                  console.log(newValue);
                }}
                centered
                TabIndicatorProps={{
                  style: {
                    backgroundColor: "white",
                    height: "4px",
                  },
                }}
                sx={{
                  "& .MuiTab-root": {
                    fontWeight: "bold",
                    textTransform: "none",
                    fontSize: "14px",
                    transition: "all 0.3s ease",
                    color: "black", // <-- Texte blanc sur fond sombre
                    "&:hover": {
                      backgroundColor: "#3A3E4A",
                      color: "white", // hover rouge
                    },
                    "&.Mui-selected": {
                      color: "white",
                      backgroundColor: "#3A3E4A",
                    },
                  },
                }}
              >
                <Tab label="Vue d'ensemble" sx={{ marginRight: "0px" }} />
                <Tab label="Collabolateurs" sx={{ marginRight: "0px" }} />
                <Tab label="Vehicules" sx={{ marginRight: "0px" }} />
              </Tabs>
            </Box>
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
              background: "linear-gradient(to top, #383e4b, #414652)", // Using the base color
              width: visibile ? "5%" : "18%",
              height: "100%",

              borderRight: "1px solid #2d323d",
              position: "relative",
              left:0,
              top:0,
            }}
          >
            <div
              style={{
                width: "100%",
                margin: "auto",
                height: "450px",
                overflow: "auto",
                marginTop: "10px",
              }}
              className="scroll-container"
            >
              {visibile ? (
                <SideBar />
              ) : (
                  <Menu />
              )}
            </div>
            {visibile ? (
              <FooterSideBare />
            ) : (
                <FooterMenu />
            )}
            <div
              style={{
                display: "flex",
                position: "absolute",
                left: visibile ? "100%" : "100%",
                top: 0,
                background: "linear-gradient(to top, #383e4b, #414652)", // Matching gradient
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
              width: "95%",
              height: "100%",
              overflow: "auto",

            }}
            className="scroll-container"
          >
            <div >
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
