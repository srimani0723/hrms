import { Box, Button, Stack, useTheme, useMediaQuery } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useSelector } from "react-redux";

function SideBar() {
  const nav = useNavigate();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("user");
    nav("/login");
  };

  const buttons = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Employees", path: "/employees" },
    { label: "Teams", path: "/teams" },
    { label: "Logs", path: "/logs" },
  ];

  return (
    <Box
      sx={{
        height: "100%",
      }}
    >
      {sidebarOpen && (
        <Stack
          sx={{
            alignItems: "flex-start",
            width: sidebarOpen ? (isSmallScreen ? "100vw" : 200) : 0,
            padding: "1rem",
            gap: "1rem",
          }}
        >
          {buttons.map(({ label, path }) => (
            <Button
              key={path}
              fullWidth
              color={isActive(path) ? "#000000" : "inherit"}
              sx={{
                backgroundColor: isActive(path) ? "#C2E3FF" : "inherit",
                "&:hover": {
                  backgroundColor: isActive(path)
                    ? "#A0CFFF"
                    : "rgba(0,0,0,0.04)",
                },
              }}
              onClick={() => nav(path)}
            >
              {label}
            </Button>
          ))}

          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={onLogout}
          >
            Logout
          </Button>
        </Stack>
      )}
    </Box>
  );
}

export default SideBar;
