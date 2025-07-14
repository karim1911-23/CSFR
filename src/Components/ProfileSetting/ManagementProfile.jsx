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
  backgroundColor: "#121212",
  color: "#ffffff",
  borderColor: "#424242",
  hoverBgColor: "#1e1e1e",
  hoverTextColor: "#ffffff",
  buttonBgColor: "#333333",
  buttonTextColor: "#ffffff",
  buttonHoverBgColor: "#555555",
};

const lightStyles = {
  backgroundColor: "#ffffff",
  color: "#000000",
  borderColor: "#e0e0e0",
  hoverBgColor: "#f5f5f5",
  hoverTextColor: "#000000",
  buttonBgColor: "#e0e0e0",
  buttonTextColor: "#000000",
  buttonHoverBgColor: "#d6d6d6",
};

export default function ManagementProfile({ profil, setProfil }) {
  const [alignment, setAlignment] = useState("profile");

  const handleAlignment = (event, newAlignment) => {
    setAlignment(newAlignment);
  };
  const navigate = useNavigate();

  const styles = "dark" !== "dark" ? darkStyles : lightStyles;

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
    <Modal open={profil} onClose={()=>setProfil(false)}>
      <Card
        sx={{ minWidth: 240 }}
        style={{
          position: "absolute",
          right: "310px",
          top: profil ? "46px" : "-500px",
          border: `1px solid ${styles.borderColor}`,
          zIndex: 1000,
          background: styles.backgroundColor,
          color: styles.color,
          width: "700px",
          height: "540px",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.8)",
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
              }}
              onClick={() => setProfil(false)}
            >
              <CloseIcon />
            </div>
          </div>
          <div style={{ width: "100%", borderRadius: 0 }}>
            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleAlignment}
              aria-label="text alignment"
            >
              <ToggleButton
                style={{
                  width: "330px",
                  height: "40px",
                  borderRadius: 0,
                  backgroundColor:
                    alignment === "profile" ? "#067a7c" : "#cecece",
                  color: "white",
                  transition: "all 0.3s ease",
                  border: "none",
                }}
                value="profile"
                aria-label="left aligned"
              >
                Profle
              </ToggleButton>
              <ToggleButton
                style={{
                  width: "337px",
                  height: "40px",
                  borderRadius: 0,
                  backgroundColor:
                    alignment === "parametre" ? "#067a7c" : "#cecece",
                  color: "white",
                  transition: "all 0.3s ease",
                  border: "none",
                }}
                value="parametre"
                aria-label="centered"
              >
                Parametre
              </ToggleButton>
            </ToggleButtonGroup>
            <div
              style={{
                width: "100%",
              }}
            >
              {alignment === "profile" && <Profile />}
              <div
                style={{
                  width: "100%",
                  backgroundColor: "white",
                }}
              >
                {" "}
                {alignment === "parametre" && <Setting />}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Modal>
  );
}
