import React, { useEffect, useState, useRef } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { VehiculeService } from "../../../Services/VehiculeService";
import { Box, IconButton } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TypeChart() {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Véhicules par type",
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
        ],
        borderWidth: 1,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await VehiculeService.getTypeV();
        const labels = response.map((item) => item.label);
        const data = response.map((item) => item.count);

        setChartData({
          labels,
          datasets: [
            {
              label: "Véhicules par type",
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
              ],
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching type data:", error);
      }
    }
    fetchData();
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 12,
          padding: 16,
        },
      },
      title: {
        display: true,
        text: "Répartition des véhicules par type",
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
    cutout: "60%",
  };

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "vehicules-par-type.png";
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
      <Doughnut ref={chartRef} data={chartData} options={options} />
    </Box>
  );
}
