import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Container,
  Stack,
  Divider,
} from "@mui/material";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router-dom";
import { list, update, remove } from "./api-book.js";
import auth from "../lib/auth-helper.js";

export default function Books() {
  const [books, setBooks] = useState([]);

  const loadBooks = () => {
    list().then((data) => {
      if (!data.error) setBooks(data);
    });
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleStatus = (book) => {
    const jwt = auth.isAuthenticated();
    const newStatus = book.status === "Available" ? "Borrowed" : "Available";
    update(book._id, { status: newStatus }, jwt.token).then((data) => {
      if (!data.error) loadBooks();
    });
  };

  const handleDelete = (bookId) => {
    const jwt = auth.isAuthenticated();
    remove(bookId, jwt.token).then((data) => {
      if (!data.error) loadBooks();
    });
  };

  const jwt = auth.isAuthenticated();

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.3 }}>
            Collection
          </Typography>
          <Typography variant="h4">Library Books</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Browse the collection and track which titles are currently available.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Chip label={`${books.length} ${books.length === 1 ? "book" : "books"}`} />
          {jwt && (
            <Button component={Link} to="/books/add" variant="contained" startIcon={<AddRoundedIcon />}>
              Add Book
            </Button>
          )}
        </Stack>
      </Stack>

      {books.length === 0 ? (
        <Card sx={{ p: 5, textAlign: "center", bgcolor: "rgba(255,255,255,0.7)" }}>
          <AutoStoriesRoundedIcon sx={{ fontSize: 54, color: "primary.light", mb: 2 }} />
          <Typography variant="h6">No books are currently available.</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Add the first title to begin building the LibraryHub collection.
          </Typography>
        </Card>
      ) : (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }, gap: 3 }}>
          {books.map((book) => {
            const isOwner = jwt && book.owner && jwt.user && book.owner._id === jwt.user._id;
            return (
              <Box key={book._id}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <Box sx={{ height: 7, bgcolor: book.status === "Available" ? "success.main" : "secondary.main" }} />
                  <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                      <Box>
                        <Typography variant="h6" sx={{ lineHeight: 1.25 }}>{book.title}</Typography>
                        <Typography color="text.secondary" sx={{ mt: 0.6 }}>{book.author}</Typography>
                      </Box>
                      <Chip
                        size="small"
                        label={book.status}
                        color={book.status === "Available" ? "success" : "warning"}
                        variant="outlined"
                      />
                    </Stack>

                    <Divider sx={{ my: 2.5 }} />
                    <Stack spacing={1.1} sx={{ flexGrow: 1 }}>
                      <Typography variant="body2"><strong>Category:</strong> {book.category}</Typography>
                      <Typography variant="body2"><strong>ISBN:</strong> {book.isbn}</Typography>
                      {book.owner && (
                        <Stack direction="row" spacing={0.7} alignItems="center" color="text.secondary">
                          <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
                          <Typography variant="body2">Added by {book.owner.name}</Typography>
                        </Stack>
                      )}
                    </Stack>

                    {isOwner && (
                      <Stack direction="row" spacing={1.2} sx={{ mt: 3 }}>
                        <Button fullWidth variant="contained" onClick={() => handleStatus(book)}>
                          Change Status
                        </Button>
                        <Button variant="outlined" color="error" onClick={() => handleDelete(book._id)}>
                          Delete
                        </Button>
                      </Stack>
                    )}
                  </CardContent>
                </Card>
              </Box>
            );
          })}
        </Box>
      )}
    </Container>
  );
}
