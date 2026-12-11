import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import LocalLibraryRoundedIcon from "@mui/icons-material/LocalLibraryRounded";
import auth from "../lib/auth-helper";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate();
  const location = useLocation();
  const authenticated = auth.isAuthenticated();

  const navSx = (path) => ({
    color: "rgba(255,255,255,0.88)",
    backgroundColor: location.pathname === path ? "rgba(255,255,255,0.12)" : "transparent",
    "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" },
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "linear-gradient(110deg, #10263B 0%, #1A3A56 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72, gap: 1 }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              textDecoration: "none",
              mr: { xs: 1, md: 3 },
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2.5,
                display: "grid",
                placeItems: "center",
                background: "linear-gradient(135deg, #E4C77D, #C99A3D)",
                color: "#10263B",
              }}
            >
              <LocalLibraryRoundedIcon />
            </Box>
            <Typography variant="h6" sx={{ color: "white", letterSpacing: "-0.02em" }}>
              LibraryHub
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: "flex", gap: 0.5, flexWrap: "wrap" }}>
            <Button component={Link} to="/books" sx={navSx("/books")}>Books</Button>
            <Button component={Link} to="/users" sx={navSx("/users")}>Users</Button>
            {authenticated && (
              <Button component={Link} to="/books/add" sx={navSx("/books/add")}>Add Book</Button>
            )}
          </Box>

          {!authenticated ? (
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button component={Link} to="/signin" sx={navSx("/signin")}>Sign In</Button>
              <Button
                component={Link}
                to="/signup"
                variant="contained"
                sx={{
                  bgcolor: "secondary.main",
                  color: "#10263B",
                  "&:hover": { bgcolor: "secondary.light" },
                }}
              >
                Create Account
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <Button
                component={Link}
                to={`/user/${authenticated.user._id}`}
                sx={navSx(`/user/${authenticated.user._id}`)}
              >
                My Profile
              </Button>
              <Button
                sx={{ color: "rgba(255,255,255,0.88)" }}
                onClick={() => auth.clearJWT(() => navigate("/"))}
              >
                Sign Out
              </Button>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
