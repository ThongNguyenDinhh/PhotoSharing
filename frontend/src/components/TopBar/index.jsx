import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";
/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar() {
  const location = useLocation();
  const parts = location.pathname.split("/");
  const page = parts[1];
  const userId = parts[2];
  const user = userId ? models.userModel(userId) : null;
  let title = "User List";
  if (user) {
    const name = user.first_name + " " + user.last_name;
    if (page === "users") {
      title = name;
    }
    if (page === "photos") {
      title = "Photos of" + name;
    }
  }
  return (
    <AppBar position="absolute">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">Nguyễn Đình Thông-B23DCAT289</Typography>
        <Typography variant="h6">{title}</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;