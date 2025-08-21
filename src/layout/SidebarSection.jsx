import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  useTheme,
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";

import { nav } from "./navConfig";

const drawerWidth = 240;
const collapsedWidth = 64;

export default function SidebarSection() {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [hovered, setHovered] = useState(false);

  // Logout and clearing token from localstroage
  const handleLogout = () => {
    console.log("Logging out...");
    localStorage.removeItem("pb_token");
    navigate("/auth/login");
    handleAvatarClose();
  };
  return (
    <Drawer
      variant="permanent"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        width: hovered ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        transition: "width 0.3s ease",
        [`& .MuiDrawer-paper`]: {
          width: hovered ? drawerWidth : collapsedWidth,
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
          overflowX: "hidden",
          transition: "width 0.3s ease",
          borderRadius: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      }}
    >
      <Box>
        {/* Logo */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent={hovered ? "flex-start" : "center"}
          px={2}
          py={2}
          mb={1}
        >
          <img
            src={hovered ? "/images/logo.svg" : "/images/logo-only.svg"}
            alt="comapny logo"
            width={hovered ? 150 : 32}
          />
        </Box>

        {/* Navigation items */}
        <List disablePadding>
          {nav.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <ListItem
                key={item.label}
                disablePadding
                sx={{ display: "block" }}
              >
                <ListItemButton
                  component={Link}
                  to={item.path}
                  sx={{
                    minHeight: 56,
                    justifyContent: hovered ? "initial" : "center",
                    px: 2,
                    borderRadius: 0,
                    backgroundColor: "transparent",
                    "&:hover": {
                      backgroundColor: theme.palette.secondary.dark,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      width: 34,
                      height: 34,
                      borderRadius: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: isActive
                        ? theme.palette.primary.main
                        : "transparent",
                      color: isActive
                        ? theme.palette.secondary.main
                        : theme.palette.primary.light,
                      transition: "background-color 0.3s ease",
                    }}
                  >
                    <item.icon />
                  </ListItemIcon>
                  {hovered && (
                    <ListItemText primary={item.label} sx={{ ml: 2 }} />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Bottom logout */}
      <Box>
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                minHeight: 56,
                justifyContent: hovered ? "initial" : "center",
                px: 2,
                borderRadius: 0,
                "&:hover": {
                  backgroundColor: theme.palette.secondary.dark,
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  width: 40,
                  height: 40,
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "transparent",
                  color: theme.palette.primary.light,
                }}
              >
                <LogoutIcon />
              </ListItemIcon>
              {hovered && <ListItemText primary="Logout" sx={{ ml: 2 }} />}
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}
