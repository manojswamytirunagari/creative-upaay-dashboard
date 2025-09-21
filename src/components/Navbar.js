import React from "react";
import { Box, Typography, Avatar, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const Navbar = () => {
  return (
    <Box className="navbar">
      <TextField
        placeholder="Search for anything..."
        variant="outlined"
        size="small"
        className="search-bar"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <Box className="navbar-right">
        <Typography variant="body2" className="profile-name">
          Palak Jain
        </Typography>
        <Typography variant="caption" color="textSecondary">
          Rajasthan, India
        </Typography>
        <Avatar src="/assets/avatar1.png" alt="user" />
      </Box>
    </Box>
  );
};

export default Navbar;
