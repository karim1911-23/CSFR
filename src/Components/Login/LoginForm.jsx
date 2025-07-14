import React, { useEffect, useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import HttpsIcon from "@mui/icons-material/Https";
import LoginIcon from "@mui/icons-material/Login";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import { LoginService } from "../../Services/LoginService";

export default function LoginForm() {
  const [show, setShow] = useState(true);
  const [validInput, setvalidInput] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  let borderStat = form.email.length > 1 && form.password.length > 1;
  const navigate = useNavigate();
  const [afficher, setAfficher] = useState(true);

  useEffect(() => {
    if (validInput) {
      setAfficher(true);
      const timer = setTimeout(() => {
        setAfficher(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [validInput]);

  async function login() {
    const res = await LoginService.login(form);
    if (res.statusCode === 200) {
      sessionStorage.setItem("token", res.token);
      sessionStorage.setItem("username", res.fullName);
      sessionStorage.setItem("email", res.userAuth);
      sessionStorage.setItem("name", res.name);

      console.log(res);
      navigate("/cs/dashboard");
    } else {
      setvalidInput(true);
      setTimeout(() => {
        setAfficher(false);
      }, 2000);
    }

    setAfficher(true);
  }

  return (
    <>
      <div
        style={{
          width: "90%",
          margin: "auto",
          marginTop: "50px",
        }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div
            style={{
              width: "90%",
              marginLeft: "20px",
              position: "relative",
            }}
          >
            <input
              style={{
                width: "90%",
                outline: "none",
                height: "43px",
                borderTopRightRadius: "5px",
                borderBottomRightRadius: "5px",
                paddingLeft: "10px",
                marginLeft: "40px",
                border: "1px solid black",
              }}
              placeholder="Login"
              value={form.email}
              type="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                borderTopLeftRadius: "5px",
                borderBottomLeftRadius: "5px",
                width: "40px",
                height: "43px",
                backgroundColor: "#d0d0d0",
                border: "1px solid black",
                borderRight: 0,
              }}
            ></div>
            <PersonIcon
              style={{
                padding: "2px",
                fontSize: "30px",
                fontWeight: 100,
                position: "absolute",
                left: 5,
                top: 5,
              }}
            />
          </div>
          <div
            style={{
              width: "90%",
              marginLeft: "20px",
              marginTop: "30px",
              position: "relative",
            }}
          >
            <input
              style={{
                border: "1px solid black",
                width: "90%",
                outline: "none",
                height: "43px",
                borderTopRightRadius: "5px",
                borderBottomRightRadius: "5px",
                paddingLeft: "10px",
                marginLeft: "40px",
              }}
              placeholder="Mot de passe "
              type={show ? "password" : "text"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                borderTopLeftRadius: "5px",
                borderBottomLeftRadius: "5px",
                width: "40px",
                height: "43px",
                backgroundColor: "#d0d0d0",
                border: "1px solid black",
                borderRight: 0,
              }}
            ></div>
            <HttpsIcon
              style={{
                padding: "2px",
                fontSize: "28px",
                fontWeight: 100,
                position: "absolute",
                left: 7,
                top: 7,
              }}
            />
            <div
              style={{
                display: "flex",
                position: "absolute",
                right: 10,
                top: 10,
              }}
            >
              <VisibilityIcon
                onClick={() => setShow(!show)}
                style={{
                  display: show ? "block" : "none",
                  cursor: "pointer",
                }}
              />
              <VisibilityOffIcon
                onClick={() => setShow(!show)}
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  display: !show ? "block" : "none",
                  cursor: "pointer",
                }}
              />
            </div>
            <div
              style={{
                width: "90%",
                marginLeft: "20px",
                marginTop: "30px",
                position: "relative",
                textAlign: "center",
              }}
            >
              <button
                onClick={() => login()}
                className="btnLogin"
                style={{
                  backgroundColor: "red",
                  width: "100%",
                  borderRadius: "3px",
                  height: "43px",
                  color: "white",
                  background: "linear-gradient(to right, #732d2d, #d95050)",
                  cursor: !borderStat ? "not-allowed" : "pointer",
                  opacity: !borderStat ? "0.7" : "1",
                }}
                disabled={!borderStat}
              >
                <LoginIcon style={{ marginRight: "6px" }} /> Se connecter
              </button>
            </div>
          </div>
          <p
            style={{
              fontSize: "12px",
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            &copy; {new Date().getFullYear()} Comptoir Service.{" "}
          </p>
        </form>
        {validInput && afficher && (
          <Alert
            severity="error"
            style={{
              backgroundColor: "#561c1c",
              color: "white",
              marginTop: "40px",
            }}
          >
            Login ou Mot de passe invalid
          </Alert>
        )}
      </div>
    </>
  );
}
