import React, { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import DeleteUser from "./DeleteUser";
import auth from "../lib/auth-helper.js";
import { read } from "./api-user.js";
import { useLocation, Navigate, Link, useParams } from "react-router-dom";

export default function Profile() {
  const location = useLocation();
  const [user, setUser] = useState({});
  const [redirectToSignin, setRedirectToSignin] = useState(false);
  const jwt = auth.isAuthenticated();
  const { userId } = useParams();

  useEffect(() => {
    const abortController = new AbortController();
    read({ userId }, { t: jwt.token }, abortController.signal).then((data) => {
      if (data && data.error) setRedirectToSignin(true);
      else setUser(data);
    });
    return () => abortController.abort();
  }, [userId]);

  if (redirectToSignin) return <Navigate to="/signin" state={{ from: location.pathname }} replace />;

  const isOwnProfile = auth.isAuthenticated().user && auth.isAuthenticated().user._id === user._id;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 8 } }}>
      <Card>
        <Box sx={{ height: 100, background: "linear-gradient(120deg, #10263B, #2C5B7C)" }} />
        <CardContent sx={{ px: { xs: 3, md: 4 }, pb: 4 }}>
          <Avatar sx={{ width: 84, height: 84, bgcolor: "secondary.main", color: "#10263B", border: "5px solid white", mt: -5.5, mb: 2 }}>
            <PersonRoundedIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
            <Box>
              <Typography variant="h4">{user.name || "Profile"}</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>{user.email}</Typography>
            </Box>
            {isOwnProfile && <Chip label="Your profile" color="primary" variant="outlined" />}
          </Stack>
          <Divider sx={{ my: 3 }} />
          <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 800 }}>Member since</Typography>
          <Typography sx={{ mt: 0.5 }}>
            {user.created ? new Date(user.created).toDateString() : "Loading..."}
          </Typography>
          {isOwnProfile && (
            <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
              <Button component={Link} to={`/user/edit/${user._id}`} variant="contained" startIcon={<EditRoundedIcon />}>Edit Profile</Button>
              <DeleteUser userId={user._id} />
            </Stack>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}
