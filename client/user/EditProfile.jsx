import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  Typography,
  Alert,
  Container,
  Stack,
} from "@mui/material";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import auth from "../lib/auth-helper.js";
import { read, update } from "./api-user.js";
import { Navigate, useParams } from "react-router-dom";

export default function EditProfile() {
  const { userId } = useParams();
  const [values, setValues] = useState({ name: "", password: "", email: "", error: "", NavigateToProfile: false });
  const jwt = auth.isAuthenticated();

  useEffect(() => {
    const abortController = new AbortController();
    read({ userId }, { t: jwt.token }, abortController.signal).then((data) => {
      if (data?.error) setValues((prev) => ({ ...prev, error: data.error }));
      else setValues((prev) => ({ ...prev, name: data.name, email: data.email }));
    });
    return () => abortController.abort();
  }, [userId]);

  const clickSubmit = () => {
    const user = { name: values.name || undefined, email: values.email || undefined, password: values.password || undefined };
    update({ userId }, { t: jwt.token }, user).then((data) => {
      if (data?.error) setValues((prev) => ({ ...prev, error: data.error }));
      else setValues((prev) => ({ ...prev, userId: data._id, NavigateToProfile: true }));
    });
  };

  const handleChange = (name) => (event) => setValues({ ...values, [name]: event.target.value });
  if (values.NavigateToProfile) return <Navigate to={`/user/${values.userId}`} />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 8 } }}>
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.3 }}>Account Settings</Typography>
            <Typography variant="h4">Edit Profile</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>Update your LibraryHub account information.</Typography>
          </Box>
          <Stack spacing={2.2}>
            <TextField id="name" label="Name" value={values.name} onChange={handleChange("name")} fullWidth />
            <TextField id="email" type="email" label="Email" value={values.email} onChange={handleChange("email")} fullWidth />
            <TextField id="password" type="password" label="New Password" value={values.password} onChange={handleChange("password")} fullWidth helperText="Leave blank to keep your current password." />
            {values.error && <Alert severity="error">{values.error}</Alert>}
            <Button variant="contained" size="large" startIcon={<SaveRoundedIcon />} onClick={clickSubmit}>Save Changes</Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
