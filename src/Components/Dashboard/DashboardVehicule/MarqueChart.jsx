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

export default function MarqueChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Véhicules par marque",
        data: [],
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await VehiculeService.getMarque();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels,
          datasets: [
            {
              label: "Véhicules par marque",
              data,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching brand data:", error);
      }
    }
    fetchData();
  }, []);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "vehicules-par-marque.png";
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
        text: "Répartition des véhicules par marque",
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
