import React, { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Container,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { list } from "./api-user.js";
import auth from "../lib/auth-helper.js";
import { Link as RouterLink } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    const jwt = auth.isAuthenticated();

    if (!jwt?.token) {
      return () => abortController.abort();
    }

    list({ t: jwt.token }, abortController.signal).then((data) => {
      if (data?.error) {
        console.log(data.error);
      } else {
        setUsers(data);
      }
    });

    return () => abortController.abort();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="overline"
          sx={{
            color: "secondary.dark",
            fontWeight: 800,
            letterSpacing: 1.3,
          }}
        >
          Community
        </Typography>

        <Typography variant="h4">LibraryHub Members</Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          View registered members of the library community.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 2.5,
        }}
      >
        {users.map((item) => (
          <Box key={item._id}>
            <Card
              component={RouterLink}
              to={`/user/${item._id}`}
              sx={{
                textDecoration: "none",
                display: "block",
                transition: "0.2s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 22px 50px rgba(20,35,50,0.12)",
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "primary.main",
                    }}
                  >
                    <PersonRoundedIcon />
                  </Avatar>

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="h6" noWrap>
                      {item.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Registered member
                    </Typography>
                  </Box>

                  <IconButton>
                    <ArrowForwardRoundedIcon />
                  </IconButton>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>
    </Container>
  );
}