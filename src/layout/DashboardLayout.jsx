import React from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import SidebarSection from "./SidebarSection";

export default function DashboardLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Header />
      <SidebarSection />
      <Box
        component="main"
        sx={{
          p: 2,
          marginTop: "64px",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
