import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Stack,
} from "@mui/material";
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
    setValues({
      ...values,
      [name]: event.target.value,
    });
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
      if (data.error) {
        setValues({
          ...values,
          error: data.error,
        });
      } else {
        navigate("/books");
      }
    });
  };

  return (
    <Card
      sx={{
        maxWidth: 600,
        mx: "auto",
        mt: 5,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Add Book
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Title"
            value={values.title}
            onChange={handleChange("title")}
          />

          <TextField
            label="Author"
            value={values.author}
            onChange={handleChange("author")}
          />

          <TextField
            label="Category"
            value={values.category}
            onChange={handleChange("category")}
          />

          <TextField
            label="ISBN"
            value={values.isbn}
            onChange={handleChange("isbn")}
          />

          <TextField
            select
            label="Status"
            value={values.status}
            onChange={handleChange("status")}
          >
            <MenuItem value="Available">Available</MenuItem>
            <MenuItem value="Borrowed">Borrowed</MenuItem>
          </TextField>

          {values.error && (
            <Typography color="error">{values.error}</Typography>
          )}

          <Button variant="contained" onClick={clickSubmit}>
            Add Book
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}