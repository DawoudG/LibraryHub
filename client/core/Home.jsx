import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Card
      sx={{
        maxWidth: 800,
        margin: "auto",
        mt: 8,
        textAlign: "center",
        p: 5,
      }}
    >
      <CardContent>
        <LocalLibraryIcon sx={{ fontSize: 100, mb: 2 }} />

        <Typography variant="h2" sx={{ mb: 2 }}>
          Welcome to LibraryHub
        </Typography>

        <Typography variant="h6" sx={{ mb: 4 }}>
          Manage, browse, and organize library books in one simple cloud-connected place.
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center">
          <Link to="/books" style={{ textDecoration: "none" }}>
            <Button variant="contained" size="large">
              Browse Books
            </Button>
          </Link>

          <Link to="/signup" style={{ textDecoration: "none" }}>
            <Button variant="outlined" size="large">
              Create Account
            </Button>
          </Link>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default Home;