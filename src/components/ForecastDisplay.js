import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { motion } from "framer-motion";

const ForecastDisplay = ({ data }) => {
  return (
    <div className="forecast-container">
      {data.map((item) => (
        <motion.div key={item.dt} whileHover={{ scale:1.05 }} className="forecast-card">
          <Card>
            <CardContent>
              <Typography variant="subtitle1">
                {new Date(item.dt_txt).toLocaleDateString()}
              </Typography>
              <Typography variant="h6">{Math.round(item.main.temp)}°</Typography>
              <Typography variant="body2">{item.weather[0].main}</Typography>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default ForecastDisplay;
