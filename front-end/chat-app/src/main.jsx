import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { themeConfigs } from "./constants/index.js";
import App from "./App.jsx";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Store from "./store.js";

const savedTheme = localStorage.getItem("theme") || "light"; 
const themeObject = themeConfigs[savedTheme] || themeConfigs.light;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={Store}>
        <ThemeProvider theme={themeObject}>
          <CssBaseline>
            <App />
          </CssBaseline>
        </ThemeProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>
);
