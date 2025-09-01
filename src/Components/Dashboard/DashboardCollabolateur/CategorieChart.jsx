import React, { useEffect, useRef, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { CollaborateurService } from "../../../Services/CollaborateurService";
import { Typography, Box, IconButton } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategorieChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Collaborateurs par catégorie",
        data: [],
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8AC24A",
          "#FF5722",
          "#607D8B",
          "#9C27B0",
        ],
        cutout: "65%", // rend le cercle plus grand (donut plus fin)
      },
    ],
  });

  useEffect(() => {
    async function getData() {
      try {
        const response = await CollaborateurService.getcountCategorie();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels,
          datasets: [
            {
              label: "Collaborateurs par catégorie",
              data,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
                "#8AC24A",
                "#FF5722",
                "#607D8B",
                "#9C27B0",
              ],
              cutout: "65%",
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching categorie data:", error);
      }
    }
    getData();
  }, []);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "collaborateurs-par-categorie.png";
      link.href = chartRef.current.toBase64Image();
      link.click();
    }
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          padding: 16,
          font: {
            size: 11,
          },
        },
      },
      title: {
        display: true,
        text: "Répartition des Collaborateurs par catégorie",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 500,
        mx: "auto",
        p: 2,
        textAlign: "center",
        position: "relative",
        height: "450px",
      }}
    >
      {/* Titre en haut */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
        Collaborateurs par catégorie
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
      <Box sx={{ height: "350px", position: "relative" }}>
        <Doughnut ref={chartRef} data={chartData} options={options} />
      </Box>
    </Box>
  );
}
