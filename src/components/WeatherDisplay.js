import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { WiHumidity } from "react-icons/wi";
import { motion } from "framer-motion";

const WeatherDisplay = ({ data }) => {
  const { name, main, weather } = data;

  return (
    <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
      <Card className="weather-card">
        <CardContent>
          <Typography variant="h5">{name}</Typography>
          <Typography variant="h3">{Math.round(main.temp)}°</Typography>
          <Typography variant="h6">{weather[0].main}</Typography>
          <Typography variant="subtitle1">
            <WiHumidity size={30} /> {main.humidity}%
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default WeatherDisplay;
