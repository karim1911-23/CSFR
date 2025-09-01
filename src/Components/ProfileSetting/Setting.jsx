import React from "react";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";

const styles = {
  container: {
    color: "#333333",
    width: "100%",
    padding: "25px",
    borderRadius: "3px",
    boxSizing: "border-box",
    margin: "0 auto",
  },
  title: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  themeSelector: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  themeCircle: (isSelected) => ({
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    backgroundColor: isSelected ? "#000" : "#eee",
    border: isSelected ? "3px solid black" : "2px solid transparent",
    transition: "transform 0.2s ease",
  }),
  label: {
    fontSize: "16px",
    fontWeight: "500",
    marginBottom: "10px",
    color: "#333333",
  },
  radioGroup: {
    display: "flex",
    justifyContent: "space-between",
  },
  divider: {
    margin: "20px 0",
    height: "1px",
    background: "#ddd",
  },
};

export default function Setting() {
  const themes = [
    { id: 1, theme: "#e4004c" },
    { id: 2, theme: "#e4a900" },
    { id: 3, theme: "#149fbb" },
    { id: 4, theme: "#aa45f5" },
  ];

  return (
    <div style={styles.container}>
      {/* Thème */}
      <div style={styles.themeSelector}>
        <label style={styles.label}>Themes color</label>
        <div style={{ display: "flex", gap: "10px" }}>
          {themes.map((t) => (
            <div
              key={t.id}
              style={{
                ...styles.themeCircle(false),
                backgroundColor: t.theme,
              }}
            ></div>
          ))}
        </div>
      </div>

      <div style={styles.divider}></div>

      {/* Langue */}
{/*       <div style={{ marginBottom: "20px" }}>
        <label style={styles.label}>Language</label>
        <RadioGroup row style={styles.radioGroup}>
          <FormControlLabel value="fr" control={<Radio />} label="Français" />
          <FormControlLabel value="en" control={<Radio />} label="English" />
        </RadioGroup>
      </div> */}

{/*       <div style={styles.divider}></div>
 */}
      {/* Mode */}
      <div>
        <label style={styles.label}>Mode</label>
        <RadioGroup row style={styles.radioGroup}>
          <FormControlLabel value="dark" control={<Radio />} label="Dark" />
          <FormControlLabel value="light" control={<Radio />} label="Light" />
        </RadioGroup>
      </div>
    </div>
  );
}
