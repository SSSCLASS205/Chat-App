import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Link, Navigate } from "react-router-dom";
import { useSignUpMutation } from "../features/AuthSlice";

function Signup() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [redirect, setRedirect] = useState(false);

  const [signUp] = useSignUpMutation();

  const sendData = async () => {
    if (userName && password && emailRegex.test(email)) {
      const result = await signUp({
        userName,
        Email: email,
        Password: password,
      });
      if (result.error) {
        setError(true);
      } else {
        setRedirect(true);
      }
    } else {
      setError(true);
    }
  };

  if (redirect) return <Navigate to="/login" />;

  return (
    <Grid
      container
      wrap="nowrap"
      spacing={2}
      sx={{
        width: "100vw",
        height: "100vh",
      }}
    >
      <Grid item size={8}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            paddingTop: "45px",
            paddingLeft: "140px",
            width: "100%",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              margin: "30px",
            }}
          >
            <ChatBubbleOutlineIcon
              gutterBottom
              fontSize="large"
              sx={{
                marginLeft: "12%",
              }}
            />
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                marginLeft: "6%",
              }}
            >
              Create Account
            </Typography>
            <Typography
              variant="body2"
              sx={{
                marginLeft: "3%",
              }}
            >
              Get Started with your free account
            </Typography>
          </Box>
          <FormControl
            sx={{ width: "35%" }}
            margin="normal"
            error={error && !userName}
          >
            <TextField
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
              label="User Name"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person2OutlinedIcon />
                  </InputAdornment>
                ),
              }}
            />
          </FormControl>

          <FormControl
            sx={{ width: "35%" }}
            margin="normal"
            error={error && !emailRegex.test(email)}
          >
            <TextField
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              label="Email"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon />
                  </InputAdornment>
                ),
              }}
            />
          </FormControl>

          <FormControl
            sx={{ width: "35%" }}
            margin="normal"
            error={error && password.length < 6}
          >
            <TextField
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              required
              label="Password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <RemoveRedEyeIcon />
                      )}
                    </Button>
                  </InputAdornment>
                ),
              }}
            />
          </FormControl>
          <Button
            variant="contained"
            sx={{ mt: 2, width: "30%", height: "7%", marginLeft: "2%" }}
            onClick={sendData}
          >
            Create Account
          </Button>
          <Typography mt={2} ml="3%">
            Already have an account? <Link to="/login">Login</Link>
          </Typography>
        </Box>
      </Grid>
      <Grid
        item
        size={4}
        sx={{
          paddingRight: "100px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Grid
          container
          spacing={1.5}
          rowGap={0}
          width="100%"
          height="67%"
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {Array.from({ length: 9 }, (_, i) => (
            <Grid item size={4} key={i}>
              <Box
                sx={{
                  backgroundColor: `hsl(${(i * 40) % 360}, 70%, 60%)`,
                  aspectRatio: "1 / 1",
                  width: "100%",
                  borderRadius: 2,
                  animation: 'pulse 2s infinite ease-in-out',

                  '@keyframes pulse': {
                    "0%": {
                      filter: "brightness(100%)",
                    },
                    "50%": {
                      filter: "brightness(95%)",
                    },
                    "100%": {
                      filter: "brightness(100%)",
                    },
                  },
                }}
              />
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ maxWidth: 400, textAlign: "center" }}
          >
            Join Our Community
          </Typography>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ maxWidth: 400, textAlign: "center" }}
          >
            Connect with friends, share moments, and stay in touch with your
            loved ones
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}

export default Signup;
