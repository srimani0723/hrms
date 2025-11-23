import { AppBar, Box, Button, Stack, Typography } from "@mui/material";

import Cookies from "js-cookie";

import { useNavigate } from "react-router-dom";

function Home() {
  const nav = useNavigate();

  const token = Cookies.get("token");
  if (token) {
    nav("/dashboard");
  }

  return (
    <>
      <AppBar
        color="skyblue"
        sx={{ padding: "20px", margin: "0px" }}
        position="fixed"
      >
        <Stack
          direction={"row"}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography>HRMS</Typography>

          <Button variant="outlined" onClick={() => nav("/register")}>
            Register
          </Button>
        </Stack>
      </AppBar>

      <Box
        marginTop={"100px"}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          height: "80vh",
        }}
      >
        <Stack margin={"1rem"} sx={{ alignItems: "flex-start" }}>
          <Typography variant="h4" color="primary" marginBottom={"1rem"}>
            Human Resource Management System
          </Typography>
          <Typography marginBottom={"1rem"}>
            {" "}
            For all our Comapny needs and employee, team management.
          </Typography>
          <Stack direction={"row"} sx={{ alignItems: "flex-start" }}>
            <Button
              variant="outlined"
              sx={{ marginRight: "10px" }}
              onClick={() => nav("/register")}
            >
              Register
            </Button>

            <Button variant="contained" onClick={() => nav("/login")}>
              Login
            </Button>
          </Stack>
        </Stack>
      </Box>
    </>
  );
}

export default Home;
