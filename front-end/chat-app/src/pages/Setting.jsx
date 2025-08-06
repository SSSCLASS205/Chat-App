import React from "react";
import {
  Box,
  Card,
  Typography,
  Grid,
  Paper,
  Avatar,
  CardHeader,
  IconButton,
  Button,
} from "@mui/material";
import { red } from "@mui/material/colors";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { themeConfigs } from "../constants/index.js";

const Messages = {
  Person1: "Hello, how’s it going?",
  Person2: "I'm doing great, what about you?",
  Person1_2: "Just exploring themes today!",
};

function Setting() {
  const currentThemeName = localStorage.getItem("theme") || "light";
  const currentTheme = themeConfigs[currentThemeName];

  function handleClickButton(themeName) {
    localStorage.setItem("theme", themeName);
    window.location.reload();
  }

  return (
    <Box
      sx={{
        p: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Typography variant="h5" fontWeight={600}>
        Select a Theme
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {Object.entries(themeConfigs).map(([themeName, theme]) => (
          <Grid item key={themeName}>
            <Button onClick={() => handleClickButton(themeName)}>
              <Paper
                elevation={4}
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: 2,
                  overflow: "hidden",
                  backgroundColor: theme.palette.background.default,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                  },
                }}
              >
                <Box
                  sx={{
                    width: "60%",
                    height: "40%",
                    backgroundColor: theme.palette.primary.main,
                    borderRadius: 1,
                    mb: 1,
                  }}
                />
                <Typography variant="caption" textAlign="center" sx={{ px: 1 }}>
                  {themeName}
                </Typography>
              </Paper>
            </Button>
          </Grid>
        ))}
      </Grid>

      <Typography
        sx={{ alignSelf: "start", fontWeight: "600", fontSize: "18px" }}
      >
        Preview
      </Typography>

      <Paper
        elevation={9}
        sx={{
          borderRadius: "20px",
          width: 700,
          height: 450,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: currentTheme.palette.background.default,
          color: currentTheme.palette.text.primary,
        }}
      >
        <Card
          elevation={3}
          sx={{
            width: 450,
            height: 400,
            display: "flex",
            flexDirection: "column",
            borderRadius: 4,
            backgroundColor: currentTheme.palette.background.paper,
            color: currentTheme.palette.text.primary,
          }}
        >
          <CardHeader
            avatar={
              <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                R
              </Avatar>
            }
            action={
              <IconButton>
                <MoreVertIcon />
              </IconButton>
            }
            title="Shrimp and Chorizo Paella"
            subheader="Online"
          />

          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {Object.entries(Messages).map(([sender, message], i) => (
              <Box
                key={i}
                sx={{
                  alignSelf: sender.toLowerCase().includes("person1")
                    ? "flex-start"
                    : "flex-end",
                  backgroundColor: currentTheme.palette.primary.main,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  maxWidth: "70%",
                  color: currentTheme.palette.text.primary,
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  {sender.replace(/_/g, " ")}
                </Typography>
                <Typography variant="body2">{message}</Typography>
              </Box>
            ))}
          </Box>
        </Card>
      </Paper>
    </Box>
  );
}

export default Setting;
