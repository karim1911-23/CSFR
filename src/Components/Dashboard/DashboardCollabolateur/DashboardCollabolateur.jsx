import React from 'react'
import Cards from './Cards'
import CardCollabolateur from './CardCollabolateur';
import PosteChart from './PosteChart';
import SiteChart from './SiteChart';
import CategorieChart from './CategorieChart';
import ActiviteChart from './ActiviteChart';
import ServiceChart from './ServiceChart';
import DepartementChart from './DepartementChart';
import { useTheme } from '@mui/material';

export default function DashboardCollabolateur() {
    const theme = useTheme();
  
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <div style={{ width: "100%", display: "flex" }}>
        <div>
          <CardCollabolateur />
        </div>
        <div>
          <Cards />
        </div>
      </div>
      <div style={{ width: "100%", display: "flex" }}>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
          }}
        >
          <PosteChart />
        </div>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "30px",
          }}
        >
          <SiteChart />
        </div>
      </div>
      <div style={{ width: "100%", display: "flex" }}>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
            marginTop:"25px"
          }}
        >
          <CategorieChart />
        </div>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "30px",
            marginTop:"25px"
          }}
        >
          <ActiviteChart />
        </div>
      </div>
      <div style={{ width: "100%", display: "flex" }}>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "20px",
            marginTop:"25px"
          }}
        >
          <ServiceChart />
        </div>
        <div
          style={{
            width: "47%",
            backgroundColor: theme.palette.background.paper,
            borderRadius: theme.shape.borderRadius,
            boxShadow: theme.shadows[10],
            padding: theme.spacing(3),
            marginLeft: "30px",
            marginTop:"25px"
          }}
        >
          <DepartementChart />
        </div>
      </div>
    </div>
  );
}
