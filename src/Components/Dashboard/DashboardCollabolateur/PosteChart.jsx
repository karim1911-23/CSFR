import React, { useEffect, useRef, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { CollaborateurService } from "../../../Services/CollaborateurService";
import { useTheme, Box, IconButton, Typography } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function PosteChart() {
  const theme = useTheme();
  const chartRef = useRef(null);

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Nombre de collaborateurs",
        data: [],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  });

  useEffect(() => {
    async function getData() {
      try {
        const response = await CollaborateurService.getcountPoste();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "Collaborateurs par poste",
              data: data,
              backgroundColor: theme.palette.primary.main,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching poste data:", error);
      }
    }
    getData();
  }, [theme.palette.primary.main]);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "collaborateurs-par-poste.png";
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
        text: "Répartition des Collaborateurs par poste",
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
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Nombre de collaborateurs",
        },
      },
      x: {
        title: {
          display: true,
          text: "Postes",
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 800,
        mx: "auto",
        p: 2,
        textAlign: "center",
        position: "relative",
        height: "500px",
      }}
    >
      {/* Titre en haut */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
        Collaborateurs par poste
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
        <Bar ref={chartRef} data={chartData} options={options} />
      </Box>
    </Box>
  );
}
