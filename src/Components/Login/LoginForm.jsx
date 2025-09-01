// LoginForm.jsx
import React, { useEffect, useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import HttpsIcon from "@mui/icons-material/Https";
import LoginIcon from "@mui/icons-material/Login";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import { LoginService } from "../../Services/LoginService";
import { styled } from "@mui/material/styles";

import CircularProgress from "@mui/material/CircularProgress";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles("dark", {
      backgroundColor: theme.palette.grey[800],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: "#1a90ff",
    ...theme.applyStyles("dark", {
      backgroundColor: "#308fe8",
    }),
  },
}));

export default function LoginForm() {
  const [show, setShow] = useState(true);
  const [validInput, setValidInput] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [loading, setloading] = useState(false);
  const borderStat = form.email.length > 1 && form.password.length > 1;

  useEffect(() => {
    if (validInput) {
      const timer = setTimeout(() => setValidInput(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [validInput]);

  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  async function login() {
    setloading(true);
    const res = await LoginService.login(form);
    console.log("Login response:", res);

    if (res.statusCode === 200) {
      sessionStorage.setItem("token", res.token);
      sessionStorage.setItem("username", res.fullName);
      sessionStorage.setItem("email", res.userAuth);
      sessionStorage.setItem("name", res.name);
      if (res.role === "ADMIN") {
        setloading(false);
        navigate("/cs/dashboard");
      } else {
        sessionStorage.setItem("client", res.superviseur.client.nom);
        sessionStorage.setItem("userId", res.superviseur.id);
        navigate("/superviseur");
        setloading(false);
      }
    } else {
      setValidInput(true);
    }
  }

  const inputStyle = {
    width: "90%",
    outline: "none",
    height: "43px",
    borderRadius: "0 5px 5px 0",
    paddingLeft: "10px",
    marginLeft: "40px",
    border: "1px solid #ccc",
    fontSize: "14px",
    color: "#333",
  };

  const iconContainerStyle = {
    position: "absolute",
    left: 0,
    top: 0,
    borderRadius: "5px 0 0 5px",
    width: "40px",
    height: "43px",
    backgroundColor: "#e0e6e6",
    border: "1px solid #ccc",
    borderRight: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#345e5f",
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        style={{ width: "100%", position: "relative" }}
      >
        <div
          style={{
            width: "90%",
            margin: "auto",
            marginBottom: "30px",
            position: "relative",
          }}
        >
          <input
            type="email"
            placeholder="Login"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
          <div style={iconContainerStyle}>
            <PersonIcon fontSize="medium" />
          </div>
        </div>

        <div
          style={{
            width: "90%",
            margin: "auto",
            marginBottom: "30px",
            position: "relative",
          }}
        >
          <input
            type={show ? "password" : "text"}
            placeholder="Mot de passe"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle}
          />
          <div style={iconContainerStyle}>
            <HttpsIcon fontSize="medium" />
          </div>
          <div
            style={{
              position: "absolute",
              right: "5%",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              color: "#345e5f",
            }}
            onClick={() => setShow(!show)}
          >
            {show ? <VisibilityIcon /> : <VisibilityOffIcon />}
          </div>
        </div>

        <div style={{ width: "90%", margin: "auto", textAlign: "center" }}>
          <button
            type="submit"
            onClick={login}
            disabled={!borderStat}
            style={{
              width: "100%",
              height: "43px",
              borderRadius: "5px",
              background: borderStat
                ? "linear-gradient(to right, #345e5f, #274748)"
                : "#9db1b2",
              color: "white",
              border: "none",
              cursor: borderStat ? "pointer" : "not-allowed",
              fontWeight: "600",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              userSelect: "none",
              transition: "background-color 0.3s ease",
            }}
          >
            {loading ? (
              <>
                {" "}
                <CircularProgress
                  variant="determinate"
                  sx={(theme) => ({
                    color: theme.palette.grey[200],
                    ...theme.applyStyles("dark", {
                      color: theme.palette.grey[800],
                    }),
                  })}
                  size={30}
                  thickness={4}
                  value={100}
                />
              </>
            ) : (
              <>
                <LoginIcon /> Se connecter
              </>
            )}
          </button>
        </div>

        {validInput && (
          <Alert
            severity="error"
            style={{
              marginTop: "30px",
              backgroundColor: "#345e5f",
              color: "#fff",
              fontWeight: "600",
            }}
          >
            Login ou Mot de passe invalide
          </Alert>
        )}
      </form>
    </>
  );
}
