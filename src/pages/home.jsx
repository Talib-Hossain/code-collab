import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Link,
  Divider,
} from "@mui/material";
import {
  Code,
  MeetingRoom,
  Person,
  AddCircleOutline,
} from "@mui/icons-material";
import {v4 as uuidV4} from 'uuid';

const Home = () => {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  const handleJoin = () => {
    console.log("Joining room:", roomId, "as", username);
    // navigate to editor page or join room logic here
  };

  const handleCreateRoom = () => {
    const newRoomId = uuidV4();
    setRoomId(newRoomId);
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0F2027, #203A43, #2C5364)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "'Inter', sans-serif",
        padding: 0,
        margin: 0,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: 450,
          padding: 4,
          borderRadius: 4,
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          textAlign: "center",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
        }}
      >
        {/* Header */}
        <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
          <Code sx={{ fontSize: 40, color: "#64B5F6", mr: 1 }} />
          <Typography variant="h5" fontWeight="bold">
            CodeCollab
          </Typography>
        </Box>

        <Typography variant="body1" sx={{ mb: 3, opacity: 0.8 }}>
          Join a collaborative coding room instantly
        </Typography>

        {/* Room ID Field */}
        <TextField
          label="Room ID"
          variant="outlined"
          fullWidth
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          InputProps={{
            startAdornment: <MeetingRoom sx={{ mr: 1, color: "gray" }} />,
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              color: "white",
              "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
              "&:hover fieldset": { borderColor: "#64B5F6" },
            },
            "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
          }}
        />

        {/* Username Field */}
        <TextField
          label="Username"
          variant="outlined"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          InputProps={{
            startAdornment: <Person sx={{ mr: 1, color: "gray" }} />,
          }}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              color: "white",
              "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
              "&:hover fieldset": { borderColor: "#64B5F6" },
            },
            "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
          }}
        />

        {/* Join Button */}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{
            backgroundColor: "#64B5F6",
            color: "#0F2027",
            fontWeight: "bold",
            mb: 2,
            "&:hover": { backgroundColor: "#81D4FA" },
          }}
          onClick={handleJoin}
        >
          Join Room
        </Button>

        <Divider sx={{ backgroundColor: "rgba(255,255,255,0.2)", my: 2 }} />

        {/* Create New Room */}
        <Typography variant="body2">
          Don’t have a room?{" "}
          <Link
            component="button"
            variant="body2"
            sx={{
              color: "#81D4FA",
              fontWeight: 500,
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
            onClick={handleCreateRoom}
          >
            <AddCircleOutline sx={{ fontSize: 16, mr: 0.5, mb: -0.3 }} />
            Create new room
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Home;
