import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  IconButton,
  Avatar,
  InputAdornment,
  Badge,
  Menu,
  MenuItem,
  Divider,
  Typography,
  TextField,
  useMediaQuery,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import SettingsIcon from "@mui/icons-material/Settings";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AddHomeOutlinedIcon from "@mui/icons-material/AddHomeOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const HEIGHT = 65;
const SIDEBAR_WIDTH = 64;

export default function Header() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const open = Boolean(anchorEl);

  const mobileMenuOpen = Boolean(mobileMenuAnchor);

  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down("md"));

  // Avatar menu
  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleAvatarClose = () => setAnchorEl(null);

  //  Logout and clearing token from localstroage
  const handleLogout = () => {
    console.log("Logging out...");
    localStorage.removeItem("pb_token");
    navigate("/auth/login");
    handleAvatarClose();
  };

  const handleMobileMenuOpen = (event) =>
    setMobileMenuAnchor(event.currentTarget);
  const handleMobileMenuClose = () => setMobileMenuAnchor(null);

  return (
    <Box
      sx={{
        height: HEIGHT,
        position: "fixed",
        top: 0,
        left: SIDEBAR_WIDTH,
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      {/* Left side: Search */}
      <TextField
        placeholder="Search Events..."
        size="small"
        variant="outlined"
        sx={{ width: 250 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />

      {/* Right side: Actions */}
      <Box display="flex" alignItems="center" gap={1}>
        {/*If small screen button to setting another menu */}
        {!isSmallScreen ? (
          <>
            <Button
              variant="outlined"
              color="secondary"
              size="small"
              endIcon={<AddHomeOutlinedIcon />}
            >
              New Client
            </Button>
            <Button
              variant="contained"
              color="secondary"
              size="small"
              endIcon={<AssessmentOutlinedIcon />}
            >
              New Work Order
            </Button>
            <IconButton sx={{borderRadius:1, bgcolor: "grey.100" }}>
              <SettingsIcon />
            </IconButton>
            <IconButton sx={{borderRadius:1, bgcolor: "grey.100" }}>
              <ChatBubbleOutlineIcon />
            </IconButton>
          </>
        ) : (
          <>
            <IconButton
              onClick={handleMobileMenuOpen}
              sx={{ bgcolor: "grey.100" }}
            >
              <MoreVertIcon />
            </IconButton>
            <Menu
              anchorEl={mobileMenuAnchor}
              open={mobileMenuOpen}
              onClose={handleMobileMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem onClick={handleMobileMenuClose}>
                <AddHomeOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
                New Client
              </MenuItem>
              <MenuItem onClick={handleMobileMenuClose}>
                <AssessmentOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
                New Work Order
              </MenuItem>
              <MenuItem onClick={handleMobileMenuClose}>
                <SettingsIcon fontSize="small" sx={{ mr: 1 }} />
                Settings
              </MenuItem>
              <MenuItem onClick={handleMobileMenuClose}>
                <ChatBubbleOutlineIcon fontSize="small" sx={{ mr: 1 }} />
                Chat
              </MenuItem>
            </Menu>
          </>
        )}

        <IconButton sx={{borderRadius:1, bgcolor: "grey.100" }}>
          <Badge color="secondary" variant="dot">
            <NotificationsNoneIcon />
          </Badge>
        </IconButton>

        {/* Avatar Menu */}
        <IconButton sx={{borderRadius:1,}} onClick={handleAvatarClick}>
          <Avatar
            src="/images/user-avatar.png"
            sx={{ width: 32, height: 32 }}
          />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleAvatarClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle1">John Doe</Typography>
            <Typography variant="body2" color="text.secondary">
              john@example.com
            </Typography>
          </Box>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}
