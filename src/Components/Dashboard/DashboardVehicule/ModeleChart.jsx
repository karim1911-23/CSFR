import React, { useEffect, useRef, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { VehiculeService } from "../../../Services/VehiculeService";
import { Box, IconButton } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ModeleChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Véhicules par modèle",
        data: [],
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        tension: 0.1,
        fill: true,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await VehiculeService.getModele();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels,
          datasets: [
            {
              label: "Véhicules par modèle",
              data,
              borderColor: "rgb(75, 192, 192)",
              backgroundColor: "rgba(75, 192, 192, 0.5)",
              tension: 0.1,
              fill: true,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching model data:", error);
      }
    }
    fetchData();
  }, []);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "vehicules-par-modele.png";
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
        text: "Évolution des véhicules par modèle",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.parsed.y} véhicules`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Nombre de véhicules",
        },
      },
      x: {
        title: {
          display: true,
          text: "Modèles",
        },
      },
    },
  };

  return (
    <Box sx={{ height: "100%", position: "relative" }}>
      <IconButton
        sx={{ position: "absolute", right: 8, top: 8, zIndex: 1 }}
        onClick={handleDownload}
      >
        <SaveAltIcon />
      </IconButton>
      <Line ref={chartRef} data={chartData} options={options} />
    </Box>
  );
}
