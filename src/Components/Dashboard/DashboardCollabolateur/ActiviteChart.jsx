import React, { useEffect, useRef, useState } from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { CollaborateurService } from "../../../Services/CollaborateurService";
import { Box, Typography, IconButton } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function ActiviteChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Collaborateurs par activité",
        data: [],
        backgroundColor: "rgba(153, 102, 255, 0.4)",
        borderColor: "rgba(153, 102, 255, 1)",
      },
    ],
  });

  useEffect(() => {
    async function getData() {
      try {
        const response = await CollaborateurService.getcountActivite();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Collaborateurs par activité",
              data: data,
              backgroundColor: "rgba(153, 102, 255, 0.4)",
              borderColor: "rgba(153, 102, 255, 1)",
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching activite data:", error);
      }
    }
    getData();
  }, []);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "collaborateurs-par-activite.png";
      link.href = chartRef.current.toBase64Image();
      link.click();
    }
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Répartition des Collaborateurs par activité",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.dataset.label || "";
            const value = context.raw || 0;
            return `${label}: ${value}`;
          },
        },
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 600,
        mx: "auto",
        p: 2,
        textAlign: "center",
        position: "relative",
        height: "500px",
      }}
    >
      {/* Titre en haut */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
        Collaborateurs par activité
      </Typography>

      {/* Bouton de téléchargement */}
      <IconButton
        sx={{
          position: "absolute",
          right: 16,
          top: 16,
          zIndex: 1,
          backgroundColor: "white",
          boxShadow: 1,
          "&:hover": {
            backgroundColor: "grey.100",
          },
        }}
        onClick={handleDownload}
        size="small"
      >
        <SaveAltIcon fontSize="small" />
      </IconButton>

      {/* Graphique */}
      <Box sx={{ height: "400px", position: "relative" }}>
        <Radar ref={chartRef} data={chartData} options={options} />
      </Box>
    </Box>
  );
}
