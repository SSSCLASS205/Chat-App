import React, { useRef } from "react";
import {
  Badge,
  Box,
  Card,
  CardActions,
  CardContent,
  Divider,
  FormControl,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useUpdateProfileMutation } from "../features/AuthSlice";

function Profile() {
  let [picture] = useUpdateProfileMutation();
  const fileCLick = useRef(null);
  function handleButtonCLickIcon() {
    fileCLick.current.click();
  }
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imageUrl = reader.result;
      picture({ profilePic: imageUrl });
    };
    reader.readAsDataURL(file);
  }

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        py: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Card
        elevation={6}
        sx={{
          width: "90%",
          maxWidth: 600,
          borderRadius: 4,
          p: 3,
          backgroundColor: "#fff",
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h5" fontWeight={600} gutterBottom>
            Profile
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your profile information
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: "center",
            my: 2,
          }}
        >
          <IconButton
            onClick={handleButtonCLickIcon}
            sx={{
              width: 200,
              height: 200,
              p: 0,
            }}
          >
            <Badge
              badgeContent={<CameraAltIcon />}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              onClick={handleButtonCLickIcon}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #ccc",
                  borderRadius: "50%",
                  boxShadow: 1,
                },
              }}
            >
              <img
                src="/pad.png"
                alt="avatar"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                  border: "4px solid #000",
                }}
              />
            </Badge>
          </IconButton>
          <input
            ref={fileCLick}
            onChange={handleFileChange}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
          />
        </CardActions>
        <Typography
          variant="body2"
          textAlign="center"
          color="text.secondary"
          sx={{
            marginTop: "50px",
          }}
        >
          Click the camera icon to update your photo
        </Typography>

        <Box sx={{ mt: 3 }}>
          <FormControl fullWidth margin="normal">
            <TextField
              fullWidth
              label="User Name"
              placeholder="John Wick"
              variant="outlined"
            />
          </FormControl>
          <FormControl fullWidth margin="normal">
            <TextField
              fullWidth
              label="Email"
              placeholder="johnwick@gmail.com"
              variant="outlined"
            />
          </FormControl>
        </Box>
      </Card>

      <Card
        elevation={6}
        sx={{
          width: "90%",
          maxWidth: 600,
          borderRadius: 4,
          p: 3,
          backgroundColor: "#fff",
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight={600}
            textAlign="center"
            gutterBottom
          >
            Account Information
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Member Since
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              January 2023
            </Typography>
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Account Status
            </Typography>
            <Typography variant="body1" fontWeight={500} color="green">
              Active
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Profile;
