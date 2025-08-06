// themeConfigs.ts
import { createTheme } from "@mui/material/styles";

export const themeConfigs = {
  light: createTheme({
    palette: { mode: "light" },
  }),

  dark: createTheme({
    palette: { mode: "dark" },
  }),

  cupcake: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#fbb1bd" },
      secondary: { main: "#a3e4db" },
      background: { default: "#fdf1f6", paper: "#ffffff" },
      text: { primary: "#3c3c3c" },
    },
  }),

  bumblebee: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#fcd34d" },
      secondary: { main: "#000" },
      background: { default: "#fff8dc", paper: "#fff" },
      text: { primary: "#000" },
    },
  }),

  emerald: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#10b981" },
      secondary: { main: "#6ee7b7" },
      background: { default: "#ecfdf5", paper: "#ffffff" },
      text: { primary: "#064e3b" },
    },
  }),

  corporate: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#3b82f6" },
      secondary: { main: "#64748b" },
      background: { default: "#f8fafc", paper: "#ffffff" },
      text: { primary: "#1e293b" },
    },
  }),

  synthwave: createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#f472b6" },
      secondary: { main: "#60a5fa" },
      background: { default: "#2a003f", paper: "#3c0264" },
      text: { primary: "#fdf4ff" },
    },
  }),

  retro: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#fbbf24" },
      secondary: { main: "#22d3ee" },
      background: { default: "#fff8f1", paper: "#ffffff" },
      text: { primary: "#3b3b3b" },
    },
  }),

  cyberpunk: createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#fcee09" },
      secondary: { main: "#ff3c81" },
      background: { default: "#0f0f0f", paper: "#1f1f1f" },
      text: { primary: "#ffffff" },
    },
  }),

  valentine: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#ff6b81" },
      secondary: { main: "#f8c6d8" },
      background: { default: "#fff0f5", paper: "#ffffff" },
      text: { primary: "#4b2e83" },
    },
  }),

  halloween: createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#ff7518" },
      secondary: { main: "#000" },
      background: { default: "#1c1c1c", paper: "#2e2e2e" },
      text: { primary: "#fff" },
    },
  }),

  garden: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#34d399" },
      secondary: { main: "#fef3c7" },
      background: { default: "#f0fdf4", paper: "#ffffff" },
      text: { primary: "#064e3b" },
    },
  }),

  forest: createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#228B22" },
      secondary: { main: "#90ee90" },
      background: { default: "#0b3d0b", paper: "#1e4d1e" },
      text: { primary: "#ffffff" },
    },
  }),

  aqua: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#00ffff" },
      secondary: { main: "#7fffd4" },
      background: { default: "#e0ffff", paper: "#ffffff" },
      text: { primary: "#0f172a" },
    },
  }),

};
