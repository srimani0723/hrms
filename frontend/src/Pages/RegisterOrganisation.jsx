import axios from "axios";
import Cookies from "js-cookie";
import { useActionState, useState } from "react";

import {
  Container,
  Paper,
  Typography,
  Box,
  Stack,
  TextField,
  Button,
  IconButton,
  OutlinedInput,
  InputAdornment,
  InputLabel,
  FormControl,
  Link,
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";

import { Navigate, useNavigate } from "react-router-dom";

const RegisterOrganisation = () => {
  const [state, submitAction, isPending] = useActionState(login, {
    data: null,
    error: null,
    status: "idle",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const token = Cookies.get("token");
  if (token) {
    return <Navigate to="/dashboard" />;
  }

  async function login(prevState, formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const organisationName = formData.get("organisationName");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_URL}/auth/register`,
        {
          name,
          email,
          organisationName,
          password,
          confirmPassword,
        }
      );

      const user = res.data.user;

      if (res.data.status === "success") {
        Cookies.set("token", res.data.token, { expires: 30 });
        localStorage.setItem(`user`, JSON.stringify(user));
        navigate("/dashboard");
      }

      return {
        status: "success",
        data: res.data,
        error: null,
      };
    } catch (error) {
      return {
        status: "error",
        data: null,
        error: error.response.data.message,
      };
    }
  }

  return (
    <Container
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "95vh",
      }}
    >
      <Paper
        sx={{
          padding: "2rem",
          width: "60%",
          maxWidth: "500px",
        }}
        elevation={3}
      >
        <Typography
          variant="h4"
          sx={{ textAlign: "center", paddingBottom: "15px" }}
        >
          RegisterOrganisation
        </Typography>

        <Stack spacing={2} component="form" action={submitAction}>
          <TextField
            name="name"
            type="name"
            label="name"
            required
            disabled={isPending}
          />
          <TextField
            name="email"
            type="email"
            label="Email"
            required
            disabled={isPending}
          />
          <TextField
            name="organisationName"
            type="name"
            label="OrganisationName"
            required
            disabled={isPending}
          />

          <FormControl variant="outlined">
            <InputLabel htmlFor="outlined-adornment-password">
              Password
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              name="password"
              label="Password"
              required
              disabled={isPending}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={() => setShowPassword((show) => !show)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>

          <FormControl variant="outlined">
            <InputLabel htmlFor="outlined-adornment-confirmpassword">
              Confirm Password
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-confirmpassword"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              label="Confirm Password"
              required
              disabled={isPending}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={() => setShowConfirmPassword((show) => !show)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit"}
          </Button>

          {state.status === "error" && (
            <Typography color="error" variant="body2">
              {state.error}
            </Typography>
          )}
          {state.status === "success" && (
            <Typography color="success.main" variant="body2">
              {state.data.message}
            </Typography>
          )}

          <Typography
            variant="p"
            sx={{ fontSize: "larger", textAlign: "center" }}
          >
            Already have an account,{" "}
            <Link href="/login" underline="hover">
              {"Login"}
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
};

export default RegisterOrganisation;
