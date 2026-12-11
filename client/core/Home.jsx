import React from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import LocalLibraryRoundedIcon from "@mui/icons-material/LocalLibraryRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import CloudDoneRoundedIcon from "@mui/icons-material/CloudDoneRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "react-router-dom";

const features = [
  {
    icon: <AutoStoriesRoundedIcon />,
    title: "Organize your collection",
    text: "Browse titles, track availability, and keep your library records easy to manage.",
  },
  {
    icon: <SecurityRoundedIcon />,
    title: "Secure member access",
    text: "Protected routes and authenticated accounts keep member actions tied to the right user.",
  },
  {
    icon: <CloudDoneRoundedIcon />,
    title: "Cloud connected",
    text: "A deployed React, Express, and MongoDB stack keeps your data available beyond localhost.",
  },
];

const Home = () => {
  return (
    <Box>
      <Box
        sx={{
          background: "radial-gradient(circle at 75% 20%, rgba(201,154,61,0.20), transparent 30%), linear-gradient(135deg, #10263B 0%, #1D4667 100%)",
          color: "white",
          py: { xs: 8, md: 12 },
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.35fr 0.85fr" }, gap: 6, alignItems: "center" }}>
            <Box>
              <Chip
                label="Modern Library Management"
                sx={{
                  mb: 3,
                  bgcolor: "rgba(255,255,255,0.1)",
                  color: "#F3D58A",
                  border: "1px solid rgba(243,213,138,0.28)",
                  fontWeight: 700,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2.7rem", md: "4.5rem" },
                  lineHeight: 0.98,
                  maxWidth: 760,
                }}
              >
                Welcome to LibraryHub
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mt: 3,
                  maxWidth: 650,
                  color: "rgba(255,255,255,0.74)",
                  fontWeight: 400,
                  lineHeight: 1.65,
                }}
              >
                Manage, browse, and organize library books in one simple cloud-connected place.
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
                <Button
                  component={Link}
                  to="/books"
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    bgcolor: "secondary.main",
                    color: "#10263B",
                    px: 3,
                    "&:hover": { bgcolor: "secondary.light" },
                  }}
                >
                  Browse Books
                </Button>
                <Button
                  component={Link}
                  to="/signup"
                  size="large"
                  variant="outlined"
                  sx={{
                    color: "white",
                    borderColor: "rgba(255,255,255,0.35)",
                    px: 3,
                    "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.07)" },
                  }}
                >
                  Create Account
                </Button>
              </Stack>
            </Box>

            <Box>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  minHeight: 330,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "linear-gradient(145deg, rgba(255,255,255,0.13), rgba(255,255,255,0.06))",
                  border: "1px solid rgba(255,255,255,0.16)",
                  backdropFilter: "blur(14px)",
                  color: "white",
                }}
              >
                <Box
                  sx={{
                    width: 74,
                    height: 74,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 4,
                    bgcolor: "secondary.main",
                    color: "#10263B",
                  }}
                >
                  <LocalLibraryRoundedIcon sx={{ fontSize: 40 }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ mb: 1 }}>One place for your library.</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.68)", lineHeight: 1.7 }}>
                    Simple tools for members to discover books, manage availability, and keep collection data organized.
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.4 }}>
            Built for simplicity
          </Typography>
          <Typography variant="h4" sx={{ mt: 0.5 }}>Everything you need to manage the collection</Typography>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 3 }}>
          {features.map((feature) => (
            <Box key={feature.title}>
              <Paper
                elevation={0}
                sx={{
                  height: "100%",
                  p: 3.5,
                  border: "1px solid rgba(23,50,77,0.08)",
                  boxShadow: "0 12px 35px rgba(20,35,50,0.05)",
                }}
              >
                <Box sx={{ color: "primary.main", mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" sx={{ mb: 1 }}>{feature.title}</Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{feature.text}</Typography>
              </Paper>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
