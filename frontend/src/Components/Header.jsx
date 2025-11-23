import React from "react";
import { Stack, Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useDispatch } from "react-redux";
import { toggleSidebar } from "../Redux/uiSlice"; // Adjust this import to your actual slice

function Header() {
  const dispatch = useDispatch();

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  return (
    <Stack
      direction="row"
      sx={{
        padding: "1rem",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <IconButton onClick={handleToggleSidebar} aria-label="Toggle sidebar">
        <MenuIcon />
      </IconButton>

      <Typography variant="h6" color="success.main" sx={{ fontWeight: "bold" }}>
        HRMS
      </Typography>

      {/* Add empty Box to balance flex layout or add other header elements */}
      <div style={{ width: 40 }}></div>
    </Stack>
  );
}

export default Header;
