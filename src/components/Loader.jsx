import React from "react";

import { Box, CircularProgress } from "@mui/material";

export default function Loader({ open }) {
  if (!open) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "rgba(255,255,255,0.5)",
        zIndex: 9999,
      }}
    >
      <CircularProgress />
    </Box>
  );
}
