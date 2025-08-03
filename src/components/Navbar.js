import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundImage: `url(${process.env.PUBLIC_URL + "/qpp.jpg"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#ff0022",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Quiz Platform
        </Typography>
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/myquiz">
          My Quiz
        </Button>
        <Button color="inherit" component={Link} to="/play">
          Play Quiz
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
