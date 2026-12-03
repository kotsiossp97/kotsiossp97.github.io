import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import React, { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import MenuDrawer from "./MenuDrawer";

const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
  };

  return (
    <AppBar
      component="header"
      position="static"
      sx={{ flexGrow: 0, zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar component="nav" aria-label="Primary">
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          sx={{ mr: 1 }}
          onClick={toggleDrawer}
        >
          <MenuIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h4"
            component="a"
            href="#"
            sx={{
              textDecoration: "none",
              fontFamily: "Alkatra",
              marginRight: 2,
            }}
          >
            My Portfolio
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 0 }}>
          <Typography sx={{ fontFamily: "Alkatra" }} align="right" variant="h4">
            Konstantinos Andreou
          </Typography>
        </Box>
      </Toolbar>

      <MenuDrawer
        open={drawerOpen}
        openHandler={handleDrawerOpen}
        closeHandler={handleDrawerClose}
      />
    </AppBar>
  );
};

export default Navbar;
