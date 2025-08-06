import React, { useState } from "react";
import {
  useGetAllUsersQuery,
  useLazyGetAllMessagesQuery,
  useSendMessageMutation,
} from "../features/MessagesSlice.js";
import useSocketMessageListener from "../features/useSocketMessageListener.js";
import {
  List,
  ListItem,
  Box,
  Grid,
  Typography,
  Checkbox,
  FormControlLabel,
  ListItemButton,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  TextField,
  IconButton,
} from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import ChatIcon from "@mui/icons-material/Chat";
import SendIcon from "@mui/icons-material/Send";
import { useDispatch, useSelector } from "react-redux";
import { addMessage, setMessages } from "../features/Messages.js";

function Home({ user }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messageInput, setMessageInput] = useState("");

  const { data: usersData } = useGetAllUsersQuery();
  const [triggerGetMessages] = useLazyGetAllMessagesQuery();
  const [sendMessage] = useSendMessageMutation();

  const dispatch = useDispatch();
  const messages = useSelector((state) => state.messages.messages);

  const handleClickMessages = async (user) => {
    setSelectedUser(user);
    try {
      const response = await triggerGetMessages(user._id).unwrap();
      dispatch(setMessages(response.messages || []));
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  const handleSendMessage = async () => {
    if (messageInput.trim()) {
      try {
        const payload = { text: messageInput };
        await sendMessage({ toId: selectedUser._id, payload }).unwrap();

        dispatch(
          addMessage({
            from: user._id,
            to: selectedUser._id,
            text: messageInput,
          })
        );

        setMessageInput("");
      } catch (err) {
        console.error("Failed to send message:", err);
      }
    }
  };

  useSocketMessageListener();

  return (
    <Grid container sx={{ width: "100vw", height: "100vh" }}>
      {/* Sidebar */}
      <Grid
        item
        size={4}
        sx={{ backgroundColor: "#1e1e2f", padding: 2, color: "white" }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center", columnGap: 1, mb: 2 }}
        >
          <PeopleAltIcon fontSize="large" />
          <Typography variant="h6">Contacts</Typography>
        </Box>

        <FormControlLabel
          sx={{ mb: 1 }}
          control={<Checkbox size="small" sx={{ color: "white" }} />}
          label={
            <Typography variant="body2" sx={{ color: "white" }}>
              Show Online Users
            </Typography>
          }
        />

        <Divider sx={{ bgcolor: "gray", mb: 2 }} />

        <List sx={{ overflowY: "auto", maxHeight: "80vh" }}>
          {usersData?.Users?.map((user) => (
            <ListItemButton
              key={user._id}
              onClick={() => handleClickMessages(user)}
              selected={selectedUser?._id === user._id}
              sx={{
                borderRadius: 2,
                mb: 1,
                "&.Mui-selected": { backgroundColor: "#2e2e42" },
              }}
            >
              <ListItem>
                <ListItemAvatar>
                  <Avatar src={user.profilePic}>
                    {user.username[0]?.toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={user.username}
                  secondary="online"
                  primaryTypographyProps={{ color: "white" }}
                  secondaryTypographyProps={{ color: "lightgreen" }}
                />
              </ListItem>
            </ListItemButton>
          ))}
        </List>
      </Grid>

      {/* Chat Area */}
      <Grid
        item
        size={8}
        sx={{
          backgroundColor: "#f5f5f5",
          display: "flex",
          height: "100vh",
          overflow: "hidden",
          flexDirection: "column",
          padding: 2,
        }}
      >
        {selectedUser ? (
          <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <Avatar src={selectedUser.profilePic}>
                {selectedUser.username[0]?.toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6">{selectedUser.username}</Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "green", fontWeight: "bold" }}
                >
                  Online
                </Typography>
              </Box>
            </Box>

            <List
              sx={{
                flexGrow: 1,
                minHeight: 0,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                mb: 2,
              }}
            >
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <ListItem
                    key={msg._id}
                    sx={{
                      alignSelf:
                        msg.from !== user._id ? "flex-end" : "flex-start",
                      backgroundColor:
                        msg.from !== user._id ? "#e2e3e5" : "#cce5ff",
                      maxWidth: "20%",
                      borderRadius: 2,
                      padding: 1.5,
                      wordBreak: "break-word",
                      whiteSpace: "pre-wrap",
                      boxShadow: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        mb: 0.5,
                        position: "relative",
                      }}
                    >
                      <Avatar
                        src={
                          msg.from === user._id
                            ? user.profilePic
                            : selectedUser.profilePic
                        }
                        sx={{ width: 32, height: 32 }}
                      >
                        {(msg.from === user._id
                          ? user.username
                          : selectedUser.username)[0]?.toUpperCase()}
                      </Avatar>
                    </Box>
                    <Typography
                      fontWeight="bold"
                      variant="body2"
                      sx={{
                        alignSelf: "start",
                        fontSize: "12px",
                        position: "absolute",
                        left: "55px",
                        top: "5px",
                      }}
                    >
                      {msg.from === user._id ? "You" : selectedUser.username}
                    </Typography>
                    <Typography variant="body2" color="text.primary" sx={{marginLeft:'10px'}}>
                      {msg.text}
                    </Typography>
                  </ListItem>
                ))
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No messages found.
                </Typography>
              )}
            </List>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
              />
              <IconButton color="primary" onClick={handleSendMessage}>
                <SendIcon />
              </IconButton>
            </Box>
          </>
        ) : (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <ChatIcon color="primary" sx={{ fontSize: 80, mb: 2 }} />
            <Typography variant="h4" color="primary" gutterBottom>
              Welcome to Chatty
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Select a conversation from the sidebar to start chatting
            </Typography>
          </Box>
        )}
      </Grid>
    </Grid>
  );
}

export default Home;
