import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
  Avatar,
  Grid,
  Fab,
  Menu,
  MenuItem,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom"; 
import axios from "axios";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const API_BASE = "http://localhost:3000";

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        if (!token) {
          console.error("No auth token found");
          setLoading(false);
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };
        console.log("Fetching user profile...");

        const { data } = await axios.get(`${API_BASE}/user/profile`, { headers });
        const userData = data.user || data;

        console.log("User Data (from backend):", userData);

        //FALLBACK MOCK DATA
        const fallback = {
          // hostedEvents: [
          //   {
          //     _id: "1",
          //     eventTitle: "Tech Conference 2025",
          //     city: "Mumbai",
          //     eventImage: "/dummy-event.jpeg",
          //   },
          //   {
          //     _id: "2",
          //     eventTitle: "AI Meetup",
          //     city: "Pune",
          //     eventImage: "/dummy-event.jpeg",
          //   },
          // ],
          // registeredEvents: [
          //   {
          //     _id: "3",
          //     eventTitle: "Startup Expo",
          //     city: "Delhi",
          //     eventImage: "/dummy-event.jpeg",
          //   },
          // ],
          // likedEvents: [
          //   {
          //     _id: "4",
          //     eventTitle: "Open Source Hackathon",
          //     city: "Bangalore",
          //     eventImage: "/dummy-event.jpeg",
          //   },
          // ],
          // joinedGroups: [
          //   {
          //     _id: "5",
          //     groupName: "React Devs India",
          //     description: "A group for frontend developers.",
          //     groupImage: "/dummy-group.png",
          //   },
          // ],
          // postedResources: [
          //   {
          //     _id: "6",
          //     title: "Intro to MUI",
          //     description: "Learn how to use Material UI efficiently.",
          //   },
          // ],
        };

        userData.hostedEvents = userData.hostedEvents?.length
          ? userData.hostedEvents
          : fallback.hostedEvents;

        userData.registeredEvents = userData.registeredEvents?.length
          ? userData.registeredEvents
          : fallback.registeredEvents;

        userData.likedEvents = userData.likedEvents?.length
          ? userData.likedEvents
          : fallback.likedEvents;

        userData.joinedGroups = userData.joinedGroups?.length
          ? userData.joinedGroups
          : fallback.joinedGroups;

        userData.postedResources = userData.postedResources?.length
          ? userData.postedResources
          : fallback.postedResources;

        setUser(userData);
      } catch (error) {
        console.error("Error fetching profile:", error);
        console.error("Error details:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [token]);

  const handleOpenMenu = (event) => setAnchorEl(event.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);
  const handleNavigate = (path) => {
    handleCloseMenu();
    navigate(path);
  };

  // Loading indicator
  if (loading)
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh" sx={{ bgcolor: "#000" }}>
        <CircularProgress color="primary" />
      </Box>
    );

  // No user fallback
  if (!user)
    return (
      <Box textAlign="center" mt={5} color="#fff">
        <Typography variant="h6">User data not found. Please log in again.</Typography>
      </Box>
    );

  const scrollContainer = {
    display: "flex",
    overflowX: "auto",
    gap: "16px",
    paddingBottom: "10px",
    scrollSnapType: "x mandatory",
    "&::-webkit-scrollbar": { display: "none" },
  };

  const cardStyle = {
    flex: "0 0 auto",
    scrollSnapAlign: "start",
    width: 260,
    bgcolor: "#1a1a1a",
    color: "#fff",
    borderRadius: 3,
    transition: "transform 0.3s ease",
    "&:hover": { transform: "translateY(-4px)" },
  };

  const resolveImage = (imgPath) => {
    if (!imgPath) return "/dummy-event.jpeg";
    if (imgPath.startsWith("http") || imgPath.startsWith("/")) return imgPath;
    return `http://localhost:3000/${imgPath}`;
  };

  const renderEventCards = (events, emptyMsg) => (
    <Box sx={scrollContainer}>
      {events?.length > 0 ? (
        events.map((event) => (
          <Card key={event._id} sx={cardStyle}>
            {event.imageUrl && (
              <CardMedia
                component="img"
                height="160"
                image={resolveImage(event.imageUrl)}
                alt={event.title}
              />
            )}
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                {event.eventTitle || event.title}
              </Typography>
              <Typography variant="body2" color="#aaa">
                {event.city || event.location || "No city info"}
              </Typography>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography>{emptyMsg}</Typography>
      )}
    </Box>
  );

  const renderResourceCards = (resources) => (
    <Box sx={scrollContainer}>
      {resources?.length > 0 ? (
        resources.map((res) => (
          <Card key={res._id} sx={cardStyle}>
            {res.resourceImageUrl && (
              <CardMedia
                component="img"
                height="160"
                image={resolveImage(res.resourceImageUrl)}
                alt={res.title}
              />
            )}
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                {res.title}
              </Typography>
              <Typography variant="body2" color="#aaa">
                {res.description?.slice(0, 60) || "No description"}...
              </Typography>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography>No resources posted yet.</Typography>
      )}
    </Box>
  );

  return (
    <Box
      sx={{
        bgcolor: "#000",
        color: "#fff",
        minHeight: "100vh",
        py: 6,
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
      }}
    >
      <Container maxWidth="lg" sx={{ px: 3 }}>
        {/* 👤 Profile Section */}
        <Grid container spacing={3} justifyContent="center" mb={6}>
          <Grid item xs={12} md={4} textAlign="center">
            <Avatar
              src={user.profileImageUrl ? resolveImage(user.profileImageUrl) : ""}
              alt={user.name}
              sx={{
                width: 140,
                height: 140,
                mx: "auto",
                mb: 2,
                border: "3px solid #555",
              }}
            />
            <Typography variant="h5" fontWeight="bold">
              {user.name || "Name not available"}
            </Typography>
            <Typography variant="body1" sx={{ color: "#aaa" }}>
              {user.email || "Email not available"}
            </Typography>
            <Typography variant="body2" sx={{ color: "#888" }}>
              {user.city || "City not specified"}
            </Typography>
          </Grid>
        </Grid>

        {/* Hosted Events */}
        <Typography variant="h6" mb={2}>
          Hosted Events
        </Typography>
        {renderEventCards(user.hostedEvents, "No hosted events yet.")}

        {/* Registered Events */}
        <Typography variant="h6" mt={5} mb={2}>
          Registered Events
        </Typography>
        {renderEventCards(user.registeredEvents, "No registered events yet.")}

        {/* Liked Events */}
        <Typography variant="h6" mt={5} mb={2}>
          Liked Events
        </Typography>
        {renderEventCards(user.likedEvents, "No liked events yet.")}

        {/* Joined Groups */}
        <Typography variant="h6" mt={5} mb={2}>
          Joined Groups
        </Typography>
        <Box sx={scrollContainer}>
          {user.joinedGroups?.length > 0 ? (
            user.joinedGroups.map((group) => (
              <Card key={group._id} sx={cardStyle}>
                {group.groupImageUrl && (
                  <CardMedia
                    component="img"
                    height="160"
                    image={resolveImage(group.groupImageUrl)}
                    alt={group.name}
                  />
                )}
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {group.name}
                  </Typography>
                  <Typography variant="body2" color="#aaa">
                    {group.description?.slice(0, 60)}...
                  </Typography>
                </CardContent>
              </Card>
            ))
          ) : (
            <Typography>No joined groups yet.</Typography>
          )}
        </Box>

        {/* Posted Resources */}
        <Typography variant="h6" mt={5} mb={2}>
          Posted Resources
        </Typography>
        {renderResourceCards(user.postedResources)}
      </Container>

      <Fab
        color="primary"
        onClick={handleOpenMenu}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          backgroundColor: "#1976d2",
          "&:hover": { backgroundColor: "#1565c0" },
        }}
      >
        <EditIcon />
      </Fab>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        transformOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MenuItem onClick={() => handleNavigate("/update-name")}>Update Name</MenuItem>
        <MenuItem onClick={() => handleNavigate("/update-city")}>Update City</MenuItem>
        <MenuItem onClick={() => handleNavigate("/update-profileImage")}>Update Profile Image</MenuItem>
        <MenuItem onClick={() => handleNavigate("/update-password")}>Update Password</MenuItem>
      </Menu>
    </Box>
  );
};

export default ProfilePage;
