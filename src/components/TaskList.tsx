
import { useState } from "react";
import type { Task } from "../types";

import {
  Box,
  Checkbox,
  IconButton,
  Typography,
  Button,
  Stack
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

interface TaskListProps {
  tasks: Task[];
  memberName: string;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
  readOnly: boolean;
}

function TaskList({
  tasks,
  memberName,
  onToggleTask,
  onDeleteTask,
  readOnly
}: TaskListProps) {
  const [filter, setFilter] = useState<"all" | "open" | "done">("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "open") return !task.completed;
    if (filter === "done") return task.completed;
    return true;
  });

  return (
    <Box sx={{ mt: 3, mb: 4 }}>
      <Typography variant="h6" gutterBottom>
        Tasks for {memberName}
      </Typography>

      {readOnly && (
  <Typography color="warning.main" sx={{ mb: 2 }}>
    You can only view.
  </Typography>
)}

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant={filter === "all" ? "contained" : "outlined"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>

        <Button
          variant={filter === "open" ? "contained" : "outlined"}
          onClick={() => setFilter("open")}
        >
          Open
        </Button>

        <Button
          variant={filter === "done" ? "contained" : "outlined"}
          onClick={() => setFilter("done")}
        >
          Done
        </Button>
      </Stack>

      {filteredTasks.length === 0 ? (
        <Typography>No tasks found.</Typography>
      ) : (
        filteredTasks.map((task) => (
          <Box
            key={task.id}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "white",
              color: "#222",
              padding: 1,
              mb: 1,
              borderRadius: 1
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Checkbox
                disabled={readOnly}
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />

              <Typography
                sx={{
                  textDecoration: task.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {task.title}
              </Typography>
            </Box>

            <IconButton
              disabled={readOnly}
              color="error"
              aria-label={`Delete ${task.title}`}
              onClick={() => onDeleteTask(task.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        ))
      )}
    </Box>
  );
}

export default TaskList;
