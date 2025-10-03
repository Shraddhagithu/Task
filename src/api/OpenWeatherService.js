import axios from "axios";

const API_KEY = "7a23fc734dbe1d92d6724ca145b573c1";

export const fetchWeather = async (city, units="metric") => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`
  );
  return response.data;
};

export const fetchForecast = async (city, units="metric") => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${units}`
  );
  return response.data;
};
