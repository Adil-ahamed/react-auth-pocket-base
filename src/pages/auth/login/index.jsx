import React from "react";
import { useNavigate } from "react-router-dom";

import { Box, Typography, Button, Divider, useTheme } from "@mui/material";

import AuthCard from "../components/AuthCard";
import LoginForm from "./components/LoginForm";

export default function Index() {
  const theme = useTheme();
  const navigate = useNavigate();

  // navigate to reg form
  const handleNavigate = () => {
    navigate("/auth/registration");
  };

  return (
    <AuthCard>
      {/* Logo and title */}
      <Box mb={1}>
        <img src="/images/logo.svg" alt="company name" width={200} />
        <Typography
          variant="h5"
          color={theme.palette.primary.light}
          sx={{ mt: 2.5 }}
          gutterBottom
        >
          <span style={{ color: "#fff" }}>Log in</span> to your account!
        </Typography>
        <Typography variant="body2" color="grey.400">
          Enter your email and password to login
        </Typography>
      </Box>

      {/* Login form */}
      <LoginForm />

      <Divider sx={{ borderColor: theme.palette.primary.dark, my: 1 }} />

      <Box mt={2} mb={1} textAlign="center">
        <Typography gutterBottom variant="caption" color="grey.500">
          Don’t have account?
        </Typography>
      </Box>

      {/* Create account button */}
      <Button fullWidth variant="outlined" onClick={handleNavigate}>
        Create New Account
      </Button>

      {/* Footer */}
      <Box mt={4} textAlign="center">
        <Typography variant="caption" color="grey.500">
          2025 © Demo Panel | FE
        </Typography>
      </Box>
    </AuthCard>
  );
}
