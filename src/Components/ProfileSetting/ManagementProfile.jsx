import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Divider,
  Modal,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import SettingsIcon from "@mui/icons-material/Settings";
import Setting from "./Setting";
import Profile from "./Profile";

const darkStyles = {
  backgroundColor: "#2d323d", // Darker shade of base color
  color: "black",
  borderColor: "#414652", // Base color
  hoverBgColor: "#383e4b", // Slightly lighter
  hoverTextColor: "#ffffff",
  buttonBgColor: "#414652", // Base color
  buttonTextColor: "#ffffff",
  buttonHoverBgColor: "#4e5564", // Lighter variant
  activeColor: "#5a6275", // Lightest variant for active states
};

const lightStyles = {
  backgroundColor: "#f5f6f8", // Very light gray
  color: "#414652", // Base color as text
  borderColor: "#d1d5db",
  hoverBgColor: "#e5e7eb",
  hoverTextColor: "#414652",
  buttonBgColor: "#e5e7eb",
  buttonTextColor: "#414652",
  buttonHoverBgColor: "#d1d5db",
  activeColor: "#b8bec9",
};

export default function ManagementProfile({ profil, setProfil }) {
  const [alignment, setAlignment] = useState("profile");
  const [theme] = useState("dark"); // Default to dark theme

  const handleAlignment = (event, newAlignment) => {
    setAlignment(newAlignment);
  };
  const navigate = useNavigate();

  const styles = theme === "dark" ? darkStyles : lightStyles;

  function Logout() {
    if (localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");
      localStorage.removeItem("userAuth");
      localStorage.removeItem("fullName");
      navigate("/");
    }
  }

  return (
    <Modal open={profil} onClose={() => setProfil(false)}>
      <Card
        sx={{ minWidth: 240 }}
        style={{
          position: "absolute",
          top: profil ? "50%" : "-500px",
          border: `1px solid ${styles.borderColor}`,
          zIndex: 1000,
          
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: styles.color,
          width: "700px",
          height: "600px",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.5)",
          borderRadius: "8px",
        }}
      >
        <CardContent>
          <div
            style={{
              margin: "0px 0px 15px 0px",
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: "22px" }}></div>
            <div
              className="flex items-center justify-center"
              style={{
                width: "30px",
                height: "30px",
                border: `1px solid ${styles.borderColor}`,
                borderRadius: "50%",
                cursor: "pointer",
                backgroundColor: styles.buttonBgColor,
                color: styles.buttonTextColor,
                "&:hover": {
                  backgroundColor: styles.buttonHoverBgColor,
                },
              }}
              onClick={() => setProfil(false)}
            >
              <CloseIcon fontSize="small" />
            </div>
          </div>
          <div style={{ width: "100%", borderRadius: 0 }}>
            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleAlignment}
              aria-label="text alignment"
              sx={{
                width: "100%",
                "& .MuiToggleButtonGroup-grouped": {
                  border: 0,
                },
              }}
            >
              <ToggleButton
                style={{
                  width: "100%",
                  height: "40px",
                  borderRadius: "4px 0 0 4px",
                  backgroundColor:
                    alignment === "profile"
                      ? styles.activeColor
                      : styles.buttonBgColor,
                  color: styles.buttonTextColor,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: styles.buttonHoverBgColor,
                  },
                }}
                value="profile"
                aria-label="left aligned"
              >
                <AccountCircleIcon sx={{ mr: 1 }} />
                Profile
              </ToggleButton>
              {/*  <ToggleButton
                style={{
                  width: "50%",
                  height: "40px",
                  borderRadius: "0 4px 4px 0",
                  backgroundColor:
                    alignment === "parametre"
                      ? styles.activeColor
                      : styles.buttonBgColor,
                  color: styles.buttonTextColor,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: styles.buttonHoverBgColor,
                  },
                }}
                value="parametre"
                aria-label="centered"
              >
                <SettingsIcon sx={{ mr: 1 }} />
                Settings
              </ToggleButton> */}
            </ToggleButtonGroup>
            <Divider sx={{ my: 2 }} />
            <div
              style={{
                width: "100%",
                height: "440px",
                overflow: "auto",
              }}
            >
              {alignment === "profile" && <Profile theme={theme} />}
              {alignment === "parametre" && (
                <Setting
                  style={{
                    backgroundColor:
                      theme === "dark" ? darkStyles.backgroundColor : "#fff",
                  }}
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Modal>
  );
}
