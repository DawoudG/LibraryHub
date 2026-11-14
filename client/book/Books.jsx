import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
} from "@mui/material";
import { list, update, remove } from "./api-book.js";
import auth from "../lib/auth-helper.js";

export default function Books() {
  const [books, setBooks] = useState([]);

  const loadBooks = () => {
    list().then((data) => {
      if (!data.error) {
        setBooks(data);
      }
    });
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleStatus = (book) => {
    const jwt = auth.isAuthenticated();

    const newStatus =
      book.status === "Available" ? "Borrowed" : "Available";

    update(book._id, { status: newStatus }, jwt.token).then((data) => {
      if (!data.error) {
        loadBooks();
      }
    });
  };

  const handleDelete = (bookId) => {
    const jwt = auth.isAuthenticated();

    remove(bookId, jwt.token).then((data) => {
      if (!data.error) {
        loadBooks();
      }
    });
  };

  const jwt = auth.isAuthenticated();

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 900,
        mx: "auto",
        mt: 5,
        p: 4,
      }}
    >
      <Typography variant="h4" sx={{ mb: 3 }}>
        Library Books
      </Typography>

      {books.length === 0 && (
        <Typography>No books are currently available.</Typography>
      )}

      <Stack spacing={2}>
        {books.map((book) => (
          <Card key={book._id} variant="outlined">
            <CardContent>
              <Typography variant="h6">{book.title}</Typography>

              <Typography>Author: {book.author}</Typography>
              <Typography>Category: {book.category}</Typography>
              <Typography>ISBN: {book.isbn}</Typography>
              <Typography>Status: {book.status}</Typography>

              {book.owner && (
                <Typography>
                  Added by: {book.owner.name}
                </Typography>
              )}

              {jwt &&
                book.owner &&
                jwt.user &&
                book.owner._id === jwt.user._id && (
                  <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      onClick={() => handleStatus(book)}
                    >
                      Change Status
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => handleDelete(book._id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Paper>
  );
}
