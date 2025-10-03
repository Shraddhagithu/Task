import React from "react";
import { Switch, FormControlLabel } from "@mui/material";

const ToggleUnit = ({ unit, onToggle }) => {
  return (
    <FormControlLabel
      control={<Switch checked={unit==="imperial"} onChange={onToggle} />}
      label={unit === "metric" ? "Celsius" : "Fahrenheit"}
    />
  );
};

export default ToggleUnit;
