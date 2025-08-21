import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  Divider,
  Grid,
  Checkbox,
  FormControlLabel,
  Button,
  Link,
  useTheme,
  Stack,
  Dialog,
} from "@mui/material";

import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import CustomField from "../../../components/CustomField";
import AuthCard from "../components/AuthCard";
import TermsAndContions from "./components/TermsAndContions";

import pb from "../../../pb";
import Loader from "../../../components/Loader";

function Index() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [avatar, setAvatar] = useState(null);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAvatar(file);
    }
  };

  // Submit form
  const handleCreateAccount = async () => {
    try {
      if (formData.password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
      }

      // Password match check
      if (formData.password !== formData.passwordConfirm) {
        alert("Passwords do not match.");
        return;
      }

      // Check terms and condition
      if (!termsAccepted) {
        alert("Check the terms and condition");
        return;
      }

      setIsLoading(true);
      const data = {
        email: formData.email,
        emailVisibility: true,
        name: formData.name,
        username: formData.username,
        password: formData.password,
        passwordConfirm: formData.passwordConfirm,
        avatar,
      };

      const record = await pb.collection("users").create(data);
      console.log("Account created", record);

      await pb.collection("users").requestVerification(formData.email);
      if (record) {
        
        alert("Account created");
        navigate("/auth/login");
      }
    } catch (error) {
      console.error("Error", error);
      alert(error.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard>
      {/* Loader */}
      <Loader open={isLoading} />

      <Box maxWidth={850}>
        {/* Header section */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" color="#fff">
            Create{" "}
            <span style={{ color: theme.palette.primary.light }}>
              your account!
            </span>
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <img src="/images/logo.svg" alt="logo" width={220} />
          </Box>
        </Box>

        <Typography variant="body2" color="grey.500" mb={2}>
          Sign up to unlock exclusive features.
        </Typography>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 2 }} />

        {/* Avatar upload */}
        <Grid container spacing={4} alignItems="center" mb={2}>
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Box
              component="label"
              sx={{
                maxWidth: 150,
                height: 120,
                borderRadius: "8px",
                overflow: "hidden",
                bgcolor: "rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
              }}
            >
              {avatar ? (
                <img
                  src={URL.createObjectURL(avatar)}
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <PersonAddAltOutlinedIcon
                    sx={{ fontSize: 70, color: theme.palette.primary.dark }}
                  />
                </Box>
              )}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarChange}
              />
            </Box>
          </Grid>

          {/* Reg form fields */}
          <Grid size={{ xs: 12, sm: 6, md: 10 }}>
            <Typography variant="body2" fontWeight="500" mb={0.5}>
              Full Name
            </Typography>
            <CustomField
              placeholder="Enter your full name"
              fullWidth
              value={formData.name}
              onChange={handleChange("name")}
            />
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" fontWeight="500" mb={0.5}>
              Username
            </Typography>
            <CustomField
              placeholder="Enter your username"
              fullWidth
              value={formData.username}
              onChange={handleChange("username")}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" fontWeight="500" mb={0.5}>
              Email Address
            </Typography>
            <CustomField
              placeholder="Enter your full email"
              type="email"
              fullWidth
              value={formData.email}
              onChange={handleChange("email")}
            />
          </Grid>
        </Grid>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" fontWeight="500" mb={0.5}>
              Password
            </Typography>
            <CustomField
              placeholder="Enter password"
              type="password"
              fullWidth
              value={formData.password}
              onChange={handleChange("password")}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" fontWeight="500" mb={0.5}>
              Confirm Password
            </Typography>
            <CustomField
              placeholder="Confirm password"
              type="password"
              fullWidth
              value={formData.passwordConfirm}
              onChange={handleChange("passwordConfirm")}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  sx={{ color: "#fff" }}
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
              }
              label={
                <Typography variant="body2">
                  I accept the{" "}
                  <Link component="button" onClick={() => setTermsOpen(true)}>
                    Terms & Conditions
                  </Link>
                </Typography>
              }
              sx={{ mt: 2 }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2, mb: 2 }}
              // disabled={
              //   !termsAccepted || formData.password !== formData.passwordConfirm
              // }
              onClick={handleCreateAccount}
            >
              Create Account →
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mt: 1 }} />
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <Typography
            variant="body2"
            color={theme.palette.primary.light}
            sx={{ display: "flex", gap: 0.5 }}
          >
            Already have an account?{" "}
            <Link component="button" onClick={() => navigate("/auth/login")}>
              Log in
            </Link>
          </Typography>
          <Typography
            variant="caption"
            display="block"
            color={theme.palette.primary.light}
            align="right"
            mt={3}
          >
            2025 © Demo Panel | FE
          </Typography>
        </Stack>
      </Box>

      {/* Terms & conditions modal */}
      <Dialog
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <TermsAndContions onClose={() => setTermsOpen(false)} />
      </Dialog>
    </AuthCard>
  );
}

export default Index;
