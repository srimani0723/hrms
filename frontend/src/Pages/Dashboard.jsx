import React from "react";
import SideBar from "../Components/SideBar";
import Header from "../Components/Header";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Stack direction={"column"} sx={{ height: "100%" }}>
      <Header />
      <Stack direction={"row"} sx={{ height: "100%", width: "100%" }}>
        <SideBar />
        <Box
          sx={{
            width: "100%",
            overflow: "auto",
            padding: "1rem",
            backgroundColor: "#E8E8E8",
          }}
        >
          <Card>
            <CardContent>
              <Typography variant="h5" color="info" sx={{ fontWeight: "bold" }}>
                UserDetails
              </Typography>
              <Typography sx={{ fontWeight: "bold" }}>
                UserName: {user.name}
              </Typography>
              <Typography sx={{ fontWeight: "bold" }}>Id: {user.id}</Typography>
              <Typography sx={{ fontWeight: "bold" }}>
                Email: {user.email}
              </Typography>
              <Typography sx={{ fontWeight: "bold" }}>
                OrganisationId: {user.organisation_id}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Stack>
    </Stack>
  );
};

export default Dashboard;
