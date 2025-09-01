import React from "react";
import MapLieuArret from "./MapLieuArret";

const locationsData = [
  {
    name: "BEN MODERN",
    address: "Lotissement N° 3 - Bd Moulay Slimane, Quartier, Casablanca",
    lat: 33.605798,
    lng: -7.575994,
  },
  {
    name: "ZBIRI MECANQUE",
    address: "MWMW+7HW, Marrakech",
    lat: 31.6830103121984,
    lng: -8.05363461730811,
  },
  {
    name: "SCAMA",
    address: "JG67+MQQ, Casablanca",
    lat: 33.6117499343994,
    lng: -7.48532664989885,
  },
  {
    name: "ATS",
    address: "Sidi hajjaj, Casablanca 20640",
    lat: 33.5175168008396,
    lng: -7.4279531679936,
  },
  {
    name: "UNIPRO",
    address: "JHQ2+FMV, N9, Aïn Harrouda",
    lat: 33.6388586695903,
    lng: -7.44797573446102,
  },
  {
    name: "JTLINES",
    address:
      "En face de l'aéroport de TIT MELLIL Commune Achallalat, Titt Mellilen 29640",
    lat: 33.6008211113171,
    lng: -7.4632231304141,
  },
  {
    name: "AUTO HALL CASA",
    address: "Km 12, Autoroute Casa-Rabat, Sortie Al Qods, Casablanca 20610",
    lat: 33.6121498338403,
    lng: -7.48373065941244,
  },
  {
    name: "AUTO HALL FES RTE MEKNES",
    address: "Croisement bensouda, route de Meknès, Fès",
    lat: 34.0425874690495,
    lng: -5.06348159623437,
  },
  {
    name: "MASTOURI",
    address: "Hay Mohammadi, Casablanca",
    lat: 33.5946359552598,
    lng: -7.57517422034796,
  },
  {
    name: "AREGA",
    address: "62 Rue Ibn Yassine, Fes 30050",
    lat: 34.0298626767392,
    lng: -4.98190860980309,
  },
  {
    name: "AUTO PERFOR",
    address: "ZI GZENAYA LOT 806, Tanger",
    lat: 35.715019258289,
    lng: -5.87223529343634,
  },
  {
    name: "DTB",
    address: "68QW+WFP, Berrechid",
    lat: 33.2400556618653,
    lng: -7.65308810055112,
  },
  {
    name: "CECI",
    address: "km 10, Ancienne, Rte de Rabat, Casablanca 20253",
    lat: 33.6125138672682,
    lng: -7.51376975070658,
  },
  {
    name: "IVECO",
    address: "Rte de Rabat, Casablanca 20250",
    lat: 33.6019450867469,
    lng: -7.5527858058031,
  },
  {
    name: "THERMO KING CLIMABEL",
    address:
      "Bd Chefchaouni, Route 110 Km 12500, Lot N° 39 Q.I Sidi, Casablanca 20590",
    lat: 33.6353098136922,
    lng: -7.49697315221605,
  },
  {
    name: "AUTO ONE",
    address: "Boulevard de Makro Voie, 31 quartier Beausite, Casablanca",
    lat: 33.5967209612536,
    lng: -7.52337889810577,
  },
  {
    name: "AMANE AUTO",
    address: "2693+R7F, Salé",
    lat: 34.0195896938558,
    lng: -6.796827145134,
  },
].filter((location) => location.lat != null && location.lng != null); // Filter out invalid coordinates

const LeafletGeoComponent = () => {
  return <MapLieuArret locations={locationsData} />;
};

export default LeafletGeoComponent;
