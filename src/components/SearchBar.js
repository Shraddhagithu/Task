import React, { useState } from "react";
import { TextField, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim()) onSearch(input.trim());
    setInput("");
  };

  return (
    <div className="search-bar">
      <TextField
        label="Enter City"
        variant="outlined"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        size="small"
      />
      <IconButton color="primary" onClick={handleSearch}>
        <SearchIcon />
      </IconButton>
    </div>
  );
};

export default SearchBar;
