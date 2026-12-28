
import { useEffect, useState } from "react";

import {
  Container,
  CircularProgress,
  Typography,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
  Drawer,
  Box,
  IconButton,
  Divider
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import Navbar from "./components/Navbar";
import TeamTable from "./components/TeamTable";
import AddTask from "./components/AddTask";
import EmployeeDetails from "./components/EmployeeDetails";
import type { TeamMember, Task } from "./types";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { setApiFailureSimulation } from "./services/api";
import { useTodos } from "./hooks/useTodos";

import {
  fetchTeamData,
  addTask,
  toggleTask,
  deleteTask
} from "./redux/actions";

import {
  selectMembers,
  selectTasks,
  selectLoading,
  selectError
} from "./redux/selectors/teamSelectors";

function App() {
  const dispatch = useAppDispatch();

  const members = useAppSelector(selectMembers);
  const tasks = useAppSelector(selectTasks);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  const [selectedMemberId, setSelectedMemberId] =
    useState<number | null>(null);

  const [isViewer, setIsViewer] = useState(false);

  const [isApiFailure, setIsApiFailure] = useState(false);

  const [notification, setNotification] = useState("");

  useEffect(() => {
    dispatch(fetchTeamData());
  }, [dispatch]);

  // Select employee and open drawer
  const handleSelectMember = (id: number) => {
    setSelectedMemberId(id);
  };

  // Close employee drawer
  const handleCloseDrawer = () => {
    setSelectedMemberId(null);
  };

  // Add task
  const handleAddTask = (title: string) => {
    if (selectedMemberId === null) return;

    const newTask: Task = {
      id: Date.now(),
      userId: selectedMemberId,
      title,
      completed: false
    };

    dispatch(addTask(newTask));

    setNotification("Task added successfully!");
  };

  // Complete or reopen task
  const handleToggleTask = (id: number) => {
    dispatch(toggleTask(id));

    setNotification("Task status updated successfully!");
  };

  // Delete task
  const handleDeleteTask = (id: number) => {
    dispatch(deleteTask(id));

    setNotification("Task deleted successfully!");
  };

  // Find selected employee
  const selectedMember = members.find(
    (member: TeamMember) => member.id === selectedMemberId
  );

  // Get selected employee's tasks
  const selectedTasks = useTodos(selectedMemberId);

  return (
    <>
      <Navbar />

      <Container sx={{ mt: 4 }}>

        {/* Snackbar Notification */}
        <Snackbar
          open={notification !== ""}
          autoHideDuration={3000}
          onClose={() => setNotification("")}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right"
          }}
        >
          <Alert
            onClose={() => setNotification("")}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            {notification}
          </Alert>
        </Snackbar>

        <Typography variant="h4" gutterBottom>
          Team Workload Management Dashboard - Search Feature
        </Typography>

        {/* Viewer / Editor Mode */}
        <FormControlLabel
          control={
            <Switch
              checked={isViewer}
              onChange={(event) =>
                setIsViewer(event.target.checked)
              }
            />
          }
          label={isViewer ? "Viewer Mode" : "Editor Mode"}
        />

        {/* API Failure Simulation */}
        <FormControlLabel
          control={
            <Switch
              checked={isApiFailure}
              onChange={(event) => {
                const shouldFail = event.target.checked;

                setIsApiFailure(shouldFail);
                setApiFailureSimulation(shouldFail);

                dispatch(fetchTeamData());
              }}
            />
          }
          label="Simulate API Failure"
        />

        {/* Loading, Error and Dashboard */}
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <Typography color="error">
            {error}
          </Typography>
        ) : (
          <TeamTable
            members={members}
            tasks={tasks}
            onSelectMember={handleSelectMember}
          />
        )}

      </Container>

      {/* Employee Details Side Drawer */}
      <Drawer
        anchor="right"
        open={selectedMember !== undefined}
        onClose={handleCloseDrawer}
      >
        {selectedMember && (
          <Box
            sx={{
              width: {
                xs: "100vw",
                sm: 520
              },
              maxWidth: "100%",
              height: "100%",
              overflowY: "auto",
              p: 3
            }}
          >
            {/* Drawer Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2
              }}
            >
             <Typography
  variant="h5"
  sx={{ fontWeight: "bold" }}
>
  Employee Details
</Typography>

              <IconButton
                onClick={handleCloseDrawer}
                aria-label="Close employee details"
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Employee Information */}
            <Typography variant="h6">
              {selectedMember.name}
            </Typography>

            <Typography color="text.secondary">
              {selectedMember.email}
            </Typography>

            <Typography color="text.secondary">
              {selectedMember.company.name}
            </Typography>

            {/* Add Task */}
            <Box sx={{ mt: 3 }}>
              <AddTask
                onAddTask={handleAddTask}
                readOnly={isViewer}
              />
            </Box>

            {/* Tasks and Messages */}
            <EmployeeDetails
              member={selectedMember}
              tasks={selectedTasks}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              readOnly={isViewer}
            />

          </Box>
        )}
      </Drawer>
    </>
  );
}

export default App;
