import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Stack,
  Container,
} from "@mui/material";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import { useNavigate } from "react-router-dom";
import { create } from "./api-book.js";
import auth from "../lib/auth-helper.js";

export default function AddBook() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    status: "Available",
    error: "",
  });

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const clickSubmit = () => {
    const jwt = auth.isAuthenticated();
    const book = {
      title: values.title,
      author: values.author,
      category: values.category,
      isbn: values.isbn,
      status: values.status,
    };
    create(book, jwt.token).then((data) => {
      if (data.error) setValues({ ...values, error: data.error });
      else navigate("/books");
    });
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 7 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.3 }}>
          Collection Management
        </Typography>
        <Typography variant="h4">Add a new book</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Add a title to the shared LibraryHub collection.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack spacing={2.2}>
            <TextField label="Title" value={values.title} onChange={handleChange("title")} fullWidth />
            <TextField label="Author" value={values.author} onChange={handleChange("author")} fullWidth />
            <TextField label="Category" value={values.category} onChange={handleChange("category")} fullWidth />
            <TextField label="ISBN" value={values.isbn} onChange={handleChange("isbn")} fullWidth />
            <TextField select label="Status" value={values.status} onChange={handleChange("status")} fullWidth>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Borrowed">Borrowed</MenuItem>
            </TextField>
            {values.error && <Typography color="error">{values.error}</Typography>}
            <Button variant="contained" size="large" startIcon={<AddCircleOutlineRoundedIcon />} onClick={clickSubmit}>
              Add Book
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
