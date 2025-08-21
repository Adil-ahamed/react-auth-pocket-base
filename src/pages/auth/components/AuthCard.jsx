import React from "react";

import { Card, useTheme } from "@mui/material";

function AuthCard({ children }) {
  const theme = useTheme();
  return (
    <Card
      sx={{
        background: theme.palette.secondary.dark,
        color: theme.palette.primary.light,
        px: { xs: 2, sm: 3, md: 4 },
        pt: { xs: 2.5, sm: 4, md: 5 },
        pb: 2.5 ,
        borderRadius: 3,
      }}
    >
      {children}
    </Card>
  );
}

export default AuthCard;
