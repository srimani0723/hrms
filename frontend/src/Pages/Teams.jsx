import React, { useEffect, useState } from "react";
import SideBar from "../Components/SideBar";
import Header from "../Components/Header";
import {
  Box,
  Button,
  Stack,
  Typography,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Card,
  CardContent,
  Modal,
  useMediaQuery,
  useTheme,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeams, createTeam, updateTeam, deleteTeam } from "../Redux/Teams";
import TeamForm from "./TeamForm";
import AssignEmployeesForm from "../Components/AssignEmployeesForm";

const Teams = () => {
  const [teamFormOpen, setTeamFormOpen] = useState(false);
  const [assignFormOpen, setAssignFormOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [selectedTeamForAssign, setSelectedTeamForAssign] = useState(null);

  const dispatch = useDispatch();
  const { data: teams, loading, error } = useSelector((state) => state.teams);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleCreate = () => {
    setEditingTeam(null);
    setTeamFormOpen(true);
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    setTeamFormOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this team?")) {
      dispatch(deleteTeam(id));
    }
  };

  const handleAssignOpen = (team) => {
    if (!team) return;
    setSelectedTeamForAssign(team);
    setAssignFormOpen(true);
  };

  const handleAssignClose = () => {
    setAssignFormOpen(false);
    setSelectedTeamForAssign(null);
  };

  const handleTeamFormSubmit = (formData) => {
    if (editingTeam) {
      dispatch(updateTeam({ id: editingTeam.id, teamData: formData })).then(
        () => {
          setTeamFormOpen(false);
          setEditingTeam(null);
        }
      );
    } else {
      dispatch(createTeam(formData)).then(() => {
        setTeamFormOpen(false);
      });
    }
  };

  useEffect(() => {
    dispatch(fetchTeams());
  }, [dispatch]);

  const renderTable = () => (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 600 }} aria-label="teams table">
        <TableHead>
          <TableRow>
            <TableCell>Organisation ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Edit</TableCell>
            <TableCell>Delete</TableCell>
            <TableCell>Assign</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {teams.map((team) => (
            <TableRow
              key={team.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>{team.organisation_id}</TableCell>
              <TableCell>{team.name}</TableCell>
              <TableCell>{team.description}</TableCell>
              <TableCell>
                <IconButton
                  onClick={() => handleEdit(team)}
                  aria-label="edit team"
                >
                  <EditIcon />
                </IconButton>
              </TableCell>
              <TableCell>
                <IconButton
                  onClick={() => handleDelete(team.id)}
                  aria-label="delete team"
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
              <TableCell>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleAssignOpen(team)}
                >
                  Assign/Unassign
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderCardList = () => (
    <Stack spacing={2}>
      {teams.map((team) => (
        <Card key={team.id} variant="outlined" sx={{ maxWidth: 360 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {team.name}
            </Typography>
            <Typography>Organisation ID: {team.organisation_id}</Typography>
            <Typography>Description: {team.description}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Button
                variant="outlined"
                onClick={() => handleEdit(team)}
                fullWidth
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={() => handleDelete(team.id)}
                fullWidth
              >
                Delete
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => handleAssignOpen(team)}
              >
                Assign / Unassign Employees
              </Button>
            </Stack>
          </CardContent>
        </Card>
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
            padding: "1rem",
            backgroundColor: "#E8E8E8",
          }}
        >
          <Stack
            direction={"row"}
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "white",
              padding: "1rem",
            }}
          >
            <Typography variant="h6">Teams</Typography>
            <Button variant="outlined" onClick={handleCreate}>
              Create
            </Button>
          </Stack>
          <Stack sx={{ mt: 2 }}>
            {error ? (
              <Typography color="error">{error}</Typography>
            ) : loading ? (
              <Typography>Loading...</Typography>
            ) : isMobile ? (
              renderCardList()
            ) : (
              renderTable()
            )}
          </Stack>
        </Box>
      </Stack>

      {/* Team Create/Edit Form Modal */}
      <Modal open={teamFormOpen} onClose={() => setTeamFormOpen(false)}>
        <Box sx={{ outline: "none" }}>
          <TeamForm
            initialData={editingTeam}
            onClose={() => setTeamFormOpen(false)}
            onSubmit={handleTeamFormSubmit}
            isSubmitting={loading}
          />
        </Box>
      </Modal>

      {/* Assign/Unassign Employees Modal */}
      <Modal open={assignFormOpen} onClose={handleAssignClose}>
        <Box sx={{ outline: "none" }}>
          {selectedTeamForAssign && (
            <AssignEmployeesForm
              teamId={selectedTeamForAssign.id}
              onClose={handleAssignClose}
            />
          )}
        </Box>
      </Modal>
    </Stack>
  );
};

export default Teams;
