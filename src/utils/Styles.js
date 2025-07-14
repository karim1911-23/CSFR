export const NavLinkStyle = (isActive) => ({
  textDecoration: "none",
  color: isActive ? "black" : "white",
  background: isActive
    ? "linear-gradient(to right,#e1e1e1, #9c0000)"
    : "transparent",
  borderRight: isActive ? "4px solid #520000" : "none",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  marginTop: "10px",
  height: "50px",
  paddingLeft: "16px",
  width: "100%",
});
  

export const styleAddSuper = {
  position: "absolute",
  top: "47%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 750,
  height: 570,
  bgcolor: "background.paper",
  border: "1px solid #000",
  borderRadius: "10px",
  boxShadow: 24,
  p: 0,
};
export const styleEditSuper = {
  position: "absolute",
  top: "47%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 750,
  height: 500,
  bgcolor: "background.paper",
  border: "1px solid #000",
  borderRadius: "10px",
  boxShadow: 24,
  p: 0,
};

export const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "30px",
  fontSize: "15px",
  outline: "none",
  border: `1px solid #adadad`,
  color: "black",
  height: "43px",
  borderRadius: "5px",
};


export const themeStyles = {
  container: {
    Height: 400,
    backgroundColor: "#f8f8f8",
    color: "#000",
    borderRadius: "3px",
  },
  header: {
    fontSize: "17px",
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "black",
    /*  color: mode === "dark" ? "#ffcc00" : "#fff",
    backgroundColor: mode === "dark" ? "#2c2c2c" : `${them}`, */
  } /*
  row: {
    color: mode === "dark" ? "white" : "#333",
    backgroundColor: mode === "dark" ? "#3a3a3a" : "#fff",
    "&:nth-of-type(odd)": {
      backgroundColor: mode === "dark" ? "#2f2f2f" : "#f9f9f9",
    },
    "&:hover": {
      backgroundColor: mode === "dark" ? "#505050" : "#e6f7ff",
      color: mode === "dark" ? "#ffcc00" : "#000",
    },
  },
  cell: {
    color: mode === "dark" ? "white" : "#000",
  },
  icon: {
    color: mode === "dark" ? "#ffcc00" : "#000",
  }, */,
};

export const style = {
  position: "absolute",
  top: "45%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  height: 230,
  bgcolor:  "#f4f4f9", // Dark mode background color
  color: "#000", // Text color based on mode
  borderRadius: "8px",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  p: 2,
  display: "flex",
  flexDirection: "column",
};
export const styleShow = {
  position: "absolute",
  top: "45%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 760,
  height: 450,
  bgcolor:  "#f4f4f9", // Dark mode background color
  color: "#000", // Text color based on mode
  borderRadius: "8px",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  display: "flex",
  flexDirection: "column",
};

export const buttonContainerStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "40px",
};

export const buttonStyle = {
  width: "48%", // Chaque bouton prend 48% de la largeur du conteneur
  marginRight: "15px", // Espace entre les boutons
};


export const styleInputProfile = {
  width: "90%",
  margin: "auto",
  marginLeft:"22px",
  marginTop:"30px",
  outline: "none",
  border: "1px solid #7d8787",
  borderRadius:"4px",
  height:"43px",
  padding:"10px"
};