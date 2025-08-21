import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  useTheme,
  Snackbar,
  Alert,
} from "@mui/material";

import TelegramIcon from "@mui/icons-material/Telegram";
import HttpsOutlinedIcon from "@mui/icons-material/HttpsOutlined";

import CustomField from "../../../../components/CustomField";

import pb from "../../../../pb";
import Loader from "../../../../components/Loader";

function LoginForm() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  const [isLoading, setIsLoading] = useState(false);

  // login handler
  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const authData = await pb
        .collection("users")
        .authWithPassword(email, password);

      if (authData) {
        localStorage.setItem("pb_token", pb.authStore.token);
        setSnackbarMessage("Login successful!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);

        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
    } catch (error) {
      setSnackbarMessage(error.message);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box maxWidth={350}>
      {/* Loader */}
      <Loader open={isLoading} />

      {/* Email */}
      <CustomField
        fullWidth
        placeholder="Enter email address..."
        variant="outlined"
        margin="normal"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        InputProps={{
          startAdornment: <TelegramIcon sx={{ mr: 1, color: "grey.500" }} />,
        }}
      />

      {/* Password */}
      <CustomField
        fullWidth
        type="password"
        placeholder="Enter password..."
        variant="outlined"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        InputProps={{
          startAdornment: (
            <HttpsOutlinedIcon sx={{ mr: 1, color: "grey.500" }} />
          ),
        }}
      />

      {/* Remember me */}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mt={1}
        mb={2}
      >
        <FormControlLabel
          control={<Checkbox size="small" defaultChecked />}
          label="Remember me"
        />

        {/* Forgot password */}
        <Link
          href="#"
          underline="hover"
          color={theme.palette.primary.light}
          variant="body2"
        >
          Forgot Password?
        </Link>
      </Box>

      {/* Sign in button */}
      <Button
        fullWidth
        onClick={handleLogin}
        variant="contained"
        sx={{ mb: 2 }}
      >
        Sign In to Account
      </Button>

      {/* Alert */}
      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default LoginForm;
