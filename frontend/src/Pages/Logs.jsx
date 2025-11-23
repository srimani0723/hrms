import React, { useEffect } from "react";
import SideBar from "../Components/SideBar";
import Header from "../Components/Header";
import {
  Box,
  Stack,
  Typography,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchLogs } from "../Redux/LogsSlice";

const Logs = () => {
  const dispatch = useDispatch();
  const { data: logs, loading, error } = useSelector((state) => state.logs);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    dispatch(fetchLogs());
  }, [dispatch]);

  const renderTable = () => (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="logs table">
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell>Organisation Id</TableCell>
            <TableCell>User Id</TableCell>
            <TableCell>Action</TableCell>
            <TableCell>Timestamp</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {logs.map((log) => (
            <TableRow
              key={log.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>{log.id}</TableCell>
              <TableCell>{log.organisation_id}</TableCell>
              <TableCell>{log.user_id}</TableCell>
              <TableCell>{log.action}</TableCell>
              <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderList = () => (
    <Stack spacing={1}>
      {logs.map((log) => (
        <Paper key={log.id} sx={{ p: 2 }}>
          <Typography variant="subtitle1">
            <strong>Action:</strong> {log.action}
          </Typography>
          <Typography variant="body2">
            <strong>Organisation Id:</strong> {log.organisation_id} |{" "}
            <strong>User Id:</strong> {log.user_id}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(log.timestamp).toLocaleString()}
          </Typography>
        </Paper>
      ))}
    </Stack>
  );

  return (
    <Stack direction={"column"} sx={{ height: "100%" }}>
      <Header />
      <Stack direction={"row"} sx={{ height: "100%", width: "100%" }}>
        <SideBar />
        <Box
          sx={{
            width: "100%",
            overflow: "auto",
            p: 2,
            backgroundColor: "#E8E8E8",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              backgroundColor: "white",
              padding: "1rem",
            }}
            gutterBottom
          >
            Logs
          </Typography>
          {error ? (
            <Typography color="error">{error}</Typography>
          ) : loading ? (
            <Typography>Loading...</Typography>
          ) : isMobile ? (
            renderList()
          ) : (
            renderTable()
          )}
        </Box>
      </Stack>
    </Stack>
  );
};

export default Logs;
