import React, { useEffect, useState } from "react";
import { CollaborateurService } from "../../Services/CollaborateurService";
import { VehiculeService } from "../../Services/VehiculeService";
import { RemorqueService } from "../../Services/RemorqueService";
import { ClientService } from "../../Services/ClientService";
import { SuperviseurService } from "../../Services/SuperviseurService";
import PersonIcon from "@mui/icons-material/Person";
import GroupsIcon from "@mui/icons-material/Groups";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";

const StatCard = ({ title, value, color, Icon }) => {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 20px 12px rgba(0, 0, 0, 0.08)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        borderTop: `4px solid ${color}`,
        height: "140px",
        minWidth: "180px",
        flex: "1 1 0",
        margin: "0 10px",
        ":hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: "1rem",
              fontWeight: 500,
              color: "#666",
            }}
          >
            {title}
          </h3>
          <h2
            style={{
              margin: "8px 0 0",
              fontSize: "2rem",
              fontWeight: 700,
              color: "#333",
            }}
          >
            {value}
          </h2>
        </div>
        <div
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: color,
            marginLeft: "10px",
          }}
        >
          <Icon fontSize="medium" />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "-20px",
          right: "-20px",
          opacity: 0.6,
          color: color,
          zIndex: 0,
          fontSize: "80px",
        }}
      >
        <Icon fontSize="inherit" />
      </div>
    </div>
  );
};

export default function Cards() {
  const [stats, setStats] = useState({
    countCollab: 0,
    countVehicule: 0,
    countRemorque: 0,
    countClient: 0,
    countSuper: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [collabC, vehiculeCount, remCount, clientCou, superC] =
          await Promise.all([
            CollaborateurService.getcount(),
            VehiculeService.getcount(),
            RemorqueService.getcount(),
            ClientService.getcount(),
            SuperviseurService.getcount(),
          ]);

        setStats({
          countCollab: collabC,
          countVehicule: vehiculeCount,
          countRemorque: remCount,
          countClient: clientCou,
          countSuper: superC,
        });
      } catch (error) {
        console.error("Erreur lors de la récupération des données : ", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const statItems = [
    {
      title: "Clients",
      value: loading ? "--" : stats.countClient,
      color: "#4CAF50",
      Icon: PersonIcon,
    },
    {
      title: "Collaborateurs",
      value: loading ? "--" : stats.countCollab,
      color: "#FF4081",
      Icon: GroupsIcon,
    },
    {
      title: "Véhicules",
      value: loading ? "--" : stats.countVehicule,
      color: "#2196F3",
      Icon: DirectionsCarIcon,
    },
    {
      title: "Remorques",
      value: loading ? "--" : stats.countRemorque,
      color: "#FFC107",
      Icon: LocalShippingIcon,
    },
    {
      title: "Superviseurs",
      value: loading ? "--" : stats.countSuper,
      color: "#9C27B0",
      Icon: SupervisorAccountIcon,
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        padding: "5px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          minWidth: "fit-content",
          paddingBottom: "10px",
        }}
      >
        {statItems.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            color={stat.color}
            Icon={stat.Icon}
          />
        ))}
      </div>
    </div>
  );
}
