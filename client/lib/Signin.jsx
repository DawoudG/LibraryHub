import React, { useState } from "react";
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
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import auth from "./auth-helper.js";
import { Navigate, useLocation, Link } from "react-router-dom";
import { signin } from "./api-auth.js";

export default function Signin() {
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "", error: "", redirectToReferrer: false });

  const clickSubmit = () => {
    const user = { email: values.email || undefined, password: values.password || undefined };
    signin(user).then((data) => {
      if (data.error) setValues({ ...values, error: data.error });
      else auth.authenticate(data, () => setValues({ ...values, error: "", redirectToReferrer: true }));
    });
  };

  const handleChange = (name) => (event) => setValues({ ...values, [name]: event.target.value });
  const { from } = location.state || { from: { pathname: "/" } };

  if (values.redirectToReferrer) return <Navigate to={from} />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 9 } }}>
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.3 }}>Member Access</Typography>
            <Typography variant="h4" sx={{ mt: 0.5 }}>Welcome back</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>Sign in to manage books and your LibraryHub profile.</Typography>
          </Box>
          <Stack spacing={2.2}>
            <TextField id="email" type="email" label="Email" value={values.email} onChange={handleChange("email")} fullWidth />
            <TextField id="password" type="password" label="Password" value={values.password} onChange={handleChange("password")} fullWidth />
            {values.error && <Alert severity="error">{values.error}</Alert>}
            <Button variant="contained" size="large" startIcon={<LoginRoundedIcon />} onClick={clickSubmit}>Sign In</Button>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
            New to LibraryHub? <Box component={Link} to="/signup" sx={{ color: "primary.main", fontWeight: 700 }}>Create an account</Box>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
