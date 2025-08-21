import React from "react";

import { Card, Typography, Grid, Stack } from "@mui/material";

import MediationIcon from "@mui/icons-material/Mediation";

const cardStyle = {
  height: 250,

  backgroundColor: "#f5f5f5",
  boxShadow: "none",
  width: "100%",
  padding: 2,
};

function Index() {
  return (
    <Grid container spacing={2}>
      {/* Title */}
      <Grid size={{ xs: 12 }}>
        <Stack direction='row' alignItems='center' gap={0.5}>
          <MediationIcon sx={{ color:"text.secondary"}}/>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            Dashboard
          </Typography>
        </Stack>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Platform Dashboard
        </Typography>
      </Grid>
      {/* Card with dummy info added ,*/}
      <Grid size={{ xs: 12, sm: 8 }}>
        <Card sx={cardStyle}>
          <Typography variant="h6" gutterBottom>
            Project Alpha
          </Typography>
          <Typography variant="body2">
            This is a brief description of Project Alpha. It focuses on
            developing innovative solutions for modern challenges.
          </Typography>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={cardStyle}>
          <Typography variant="h6" gutterBottom>
            Task Management
          </Typography>
          <Typography variant="body2">
            Stay organized with our powerful task management features designed
            to boost productivity.
          </Typography>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={cardStyle}>
          <Typography variant="h6" gutterBottom>
            User Analytics
          </Typography>
          <Typography variant="body2">
            Gain insights into user behavior with detailed analytics and
            customizable reports.
          </Typography>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={cardStyle}>
          <Typography variant="h6" gutterBottom>
            Support Center
          </Typography>
          <Typography variant="body2">
            Access our comprehensive knowledge base and get help from our
            dedicated support team.
          </Typography>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={cardStyle}>
          <Typography variant="h6" gutterBottom>
            Marketing Campaigns
          </Typography>
          <Typography variant="body2">
            Launch and track your marketing campaigns with our integrated tools
            and real-time reporting.
          </Typography>
        </Card>
      </Grid>
    </Grid>
  );
}

export default Index;
