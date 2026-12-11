import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Alert,
  Container,
  Stack,
} from "@mui/material";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import { Link } from "react-router-dom";
import { create } from "./api-user";

export default function Signup() {
  const [values, setValues] = useState({ name: "", password: "", email: "", error: "" });
  const [open, setOpen] = useState(false);
  const handleChange = (name) => (event) => setValues({ ...values, [name]: event.target.value });
  const handleClose = () => setOpen(false);

  const clickSubmit = () => {
    const user = { name: values.name || undefined, email: values.email || undefined, password: values.password || undefined };
    create(user).then((data) => {
      if (data.error) setValues({ ...values, error: data.error });
      else setOpen(true);
    });
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 9 } }}>
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 800, letterSpacing: 1.3 }}>Join LibraryHub</Typography>
            <Typography variant="h4" sx={{ mt: 0.5 }}>Create your account</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>Become a member and start managing the shared collection.</Typography>
          </Box>
          <Stack spacing={2.2}>
            <TextField id="name" label="Name" value={values.name} onChange={handleChange("name")} fullWidth />
            <TextField id="email" label="Email" value={values.email} onChange={handleChange("email")} fullWidth />
            <TextField id="password" label="Password" value={values.password} onChange={handleChange("password")} type="password" fullWidth />
            {values.error && <Alert severity="error">{values.error}</Alert>}
            <Button variant="contained" size="large" startIcon={<PersonAddAltRoundedIcon />} onClick={clickSubmit}>Create Account</Button>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
            Already have an account? <Box component={Link} to="/signin" sx={{ color: "primary.main", fontWeight: 700 }}>Sign in</Box>
          </Typography>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Account created</DialogTitle>
        <DialogContent><DialogContentText>Your LibraryHub account was created successfully.</DialogContentText></DialogContent>
        <DialogActions>
          <Button component={Link} to="/signin" variant="contained" onClick={handleClose}>Continue to Sign In</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
