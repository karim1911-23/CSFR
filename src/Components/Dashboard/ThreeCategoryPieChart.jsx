import React, { useEffect, useState, useRef } from "react";
import {
  useTheme,
  Typography,
  Box,
  CircularProgress,
  Tooltip as MuiTooltip,
  IconButton,
} from "@mui/material";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";
import InfoIcon from "@mui/icons-material/Info";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import { VehiculeService } from "../../Services/VehiculeService";

// Register ChartJS components
ChartJS.register(ArcElement, ChartTooltip, Legend);

const ThreeCategoryPieChart = () => {
  const theme = useTheme();
  const chartRef = useRef(null);

  // Optionnel : définir la couleur du texte du chart (tooltip, légende)
  ChartJS.defaults.color = theme.palette.text.primary;

  const [chartData, setChartData] = useState({
    labels: ["En marche", "Disponible", "Maintenance"],
    datasets: [
      {
        data: [0, 0, 0],
        backgroundColor: [
          theme.palette.success.main,
          theme.palette.info.main,
          theme.palette.warning.main,
        ],
        borderColor: "transparent", // Pas de bord blanc
      },
    ],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [marche, disponible, maintenance] = await Promise.all([
          VehiculeService.getType("EN MARCHE"),
          VehiculeService.getType("EN ARRET DISPONIBLE"),
          VehiculeService.getType("EN ARRET - CHEZ DISTRIBUTEUR"),
        ]);

        console.log(marche);
        console.log(disponible);
        console.log(maintenance);

        setChartData((prev) => ({
          ...prev,
          datasets: [
            {
              ...prev.datasets[0],
              data: [
                Number(marche) || 0,
                Number(disponible) || 0,
                Number(maintenance) || 0,
              ],
            },
          ],
        }));
      } catch (error) {
        console.error("Error fetching vehicle data:", error);
        setError("Impossible de charger les données du statut des véhicules");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDownload = () => {
    if (chartRef.current) {
      const link = document.createElement("a");
      link.download = "statut-vehicules.png";
      link.href = chartRef.current.toBase64Image();
      link.click();
    }
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: theme.palette.text.primary,
          font: { family: theme.typography.fontFamily },
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const total = context.dataset.data.reduce(
              (a, b) => Number(a) + Number(b),
              0
            );
            const value = Number(context.raw) || 0;
            const percentage =
              total > 0 ? Math.round((value / total) * 100) : 0;
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        p: 3,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "transparent",
        position: "relative",
      }}
    >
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
        disabled={loading || error}
      >
        <SaveAltIcon fontSize="small" />
      </IconButton>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" sx={{ display: "flex", alignItems: "center" }}>
          Statut des véhicules
          <MuiTooltip title="Répartition du statut des véhicules">
            <IconButton size="small">
              <InfoIcon fontSize="small" />
            </IconButton>
          </MuiTooltip>
        </Typography>
      </Box>

      {error ? (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: theme.palette.error.main,
          }}
        >
          <Typography>{error}</Typography>
        </Box>
      ) : loading ? (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress size={60} />
        </Box>
      ) : (
        <Box
          sx={{
            flex: 1,
            position: "relative",
            height: 300,
          }}
        >
          <Doughnut ref={chartRef} data={chartData} options={chartOptions} />
        </Box>
      )}
    </Box>
  );
};

export default ThreeCategoryPieChart;
