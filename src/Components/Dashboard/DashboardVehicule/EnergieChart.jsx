import React, { useEffect, useState, useRef } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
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
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function EnergieChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Véhicules par énergie",
        data: [],
        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FFC107",
          "#FF5722",
          "#9C27B0",
          "#607D8B",
        ],
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await VehiculeService.getEnergie();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels,
          datasets: [
            {
              label: "Véhicules par énergie",
              data,
              backgroundColor: [
                "#4CAF50",
                "#2196F3",
                "#FFC107",
                "#FF5722",
                "#9C27B0",
                "#607D8B",
              ],
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching energy data:", error);
      }
    }
    fetchData();
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Répartition des véhicules par type d'énergie",
        font: {
          size: 16,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "vehicules-par-energie.png";
      link.href = chartRef.current.toBase64Image();
      link.click();
    }
  };

  return (
    <Box sx={{ height: "100%", position: "relative" }}>
      <IconButton
        sx={{ position: "absolute", right: 8, top: 8, zIndex: 1 }}
        onClick={handleDownload}
      >
        <SaveAltIcon />
      </IconButton>
      <Bar ref={chartRef} data={chartData} options={options} />
    </Box>
  );
}
