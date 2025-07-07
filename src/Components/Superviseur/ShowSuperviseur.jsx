import { Box, Button, Typography } from "@mui/material";

import CancelIcon from "@mui/icons-material/Cancel";
import InfoIcon from "@mui/icons-material/Info";
import { useState } from "react";
import { useSuperviseur } from "../../Contexts/SuperviseurContext";
import { styleShow } from "../../utils/Styles";
export default function ShowSuperviseur() {
  const { showSuperviseur, showSuperviseurId, setshowSuperviseur } =
    useSuperviseur();

  const [regions, setRegions] = useState([
    "F E S 0 1",
    "F E S 0 2",
    "F E S 0 3",
    "F E S 0 4",
  ]);

  const [vehicules, setVehicules] = useState([
    "28849-A-73",
    "28852-A-73",
    "28650-A-73",
    "28738-A-73",
  ]);

  return (
    <div>
      <Box sx={styleShow}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#f1f1f1",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
            height: "60px",
            borderBottom: "1px solid #7f7f7f",
            color: "#438d90",
          }}
        >
          <Typography
            variant="h5"
            id="confirm-deletion-title"
            gutterBottom
            style={{ marginTop: "24px", marginLeft: "20px" }}
          >
            <InfoIcon style={{ marginRight: "10px", marginTop: "1px" }} />
            Informations de Superviseurs
          </Typography>
          <CancelIcon
            style={{
              fontSize: "30px",
              cursor: "pointer",
              marginRight: "20px",
              marginTop: "15px",
            }}
            onClick={() => setshowSuperviseur(false)}
          />
        </div>
        <div style={{ width: "100%", height: "375px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "90%",
              height: "360px",
              marginLeft: "20px",
            }}
          >
            <div
              style={{
                width: "50%",
              }}
            >
              <div
                style={{
                  fontSize: "22px",
                }}
              >
                <span style={{ fontWeight: 700 }}>Nom : </span>{" "}
                <span>Qasid </span>
              </div>
              <div
                style={{
                  width: "45%",

                  marginTop: "20px",
                  fontSize: "22px",
                }}
              >
                <span style={{ fontWeight: 700 }}>Prenom : </span>{" "}
              </div>
              <div
                style={{
                  width: "45%",

                  marginTop: "20px",
                  fontSize: "22px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Eamil : </span>{" "}
              </div>
              <div
                style={{
                  width: "45%",

                  marginTop: "20px",
                  fontSize: "22px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Telephone : </span>{" "}
              </div>
              <div
                style={{
                  width: "45%",

                  marginTop: "20px",
                  fontSize: "22px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Client : </span>{" "}
              </div>
              <div
                style={{
                  width: "45%",

                  marginTop: "20px",
                  fontSize: "22px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Region : </span>{" "}
              </div>
            </div>
            <div
              style={{
                height: "350px",
                width: "40%",
                marginLeft: "22px",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "100%",
                  fontSize: "22px",
                  marginTop: "28px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Regions : </span>{" "}
                <div style={{ position: "absolute", top: 23, left: 120 }}>
                  {regions.map((r) => {
                    return (
                      <div
                        style={{
                          marginLeft: "10px",
                          marginTop: "10px",
                          width: "100%",
                          fontSize: "16px",
                        }}
                      >
                        {r}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  fontSize: "22px",
                  marginTop: "145px",
                }}
              >
                {" "}
                <span style={{ fontWeight: 700 }}>Vehicules : </span>{" "}
                <div style={{ position: "absolute", top: 201, left: 120 }}>
                  {vehicules.map((m) => {
                    return (
                      <div
                        style={{
                          width: "100%",
                          fontSize: "18px",
                          marginLeft: "10px",
                          marginTop: "10px",
                        }}
                      >
                        {m}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Box>
    </div>
  );
}
