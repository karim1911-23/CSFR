import { useTheme } from "@mui/material";
import CardVehicule from "./CardVehicule";
import Cards from "./Cards";
import EnergieChart from "./EnergieChart";
import MarqueChart from "./MarqueChart";
import ModeleChart from "./ModeleChart";
import TypeChart from "./TypeChart";
import LeafletGeoComponent from "./LeafletGeoComponent";

export default function DashboardVehicule() {
  const theme = useTheme();

  return (
    <div style={{ width: "100%", height: "100%" }}>
      {/* Première ligne */}
      <div style={{ width: "100%", display: "flex" }}>
        <div>
          <CardVehicule />
        </div>
        <div>
          <Cards />
        </div>
      </div>

      {/* Graphiques énergie et type */}
      <div style={{ width: "100%", display: "flex", height: "360px" }}>
        <div
          style={{
            width: "48%",
            height: "100%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
          }}
        >
          <EnergieChart />
        </div>
        <div
          style={{
            width: "48%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "30px",
          }}
        >
          <TypeChart />
        </div>
      </div>

      {/* Marque chart */}
      <div
        style={{
          width: "100%",
          display: "flex",
          height: "600px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
            marginTop: "25px",
          }}
        >
          <MarqueChart />
        </div>
      </div>

      {/* Modèle chart */}
      <div
        style={{
          width: "100%",
          display: "flex",
          height: "600px",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
            marginTop: "25px",
          }}
        >
          <ModeleChart />
        </div>
      </div>

      {/* Carte Leaflet */}
      <div
        style={{
          width: "100%",
          display: "flex",
          height: "600px",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "90vh",
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
            marginTop: "25px",
            marginBottom: "30px",
          }}
        >
          <LeafletGeoComponent />
        </div>
      </div>
    </div>
  );
}
