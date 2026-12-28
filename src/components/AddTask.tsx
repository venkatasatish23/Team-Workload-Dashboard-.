
import { useState } from "react";
import type { FormEvent } from "react";

import {
  Box,
  TextField,
  Button
} from "@mui/material";

interface AddTaskProps {
  onAddTask: (title: string) => void;
  readOnly: boolean;
}

function AddTask({ onAddTask, readOnly }: AddTaskProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      alert("Please enter a task!");
      return;
    }

    if (trimmedTitle.length > 100) {
      alert("Task title cannot exceed 100 characters!");
      return;
    }

    onAddTask(trimmedTitle);
    setTitle("");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 2,
        mt: 3,
        mb: 2,
        position: "relative",
        zIndex: 10
      }}
    >
      <TextField
        disabled={readOnly}
        label="Enter a new task"
        placeholder="Example: Learn Redux"
        variant="outlined"
        fullWidth
        size="medium"
        value={title}
        slotProps={{
          htmlInput: {
            maxLength: 101
          }
        }}
        onChange={(event) => setTitle(event.target.value)}
        sx={{
          backgroundColor: "#ffffff",
          borderRadius: 1,
          "& .MuiInputBase-input": {
            color: "#222222"
          },
          "& .MuiInputLabel-root": {
            color: "#555555"
          }
        }}
      />

      <Button
        variant="contained"
        type="submit"
        disabled={readOnly}
        sx={{
          minWidth: "100px",
          fontWeight: "bold"
        }}
      >
        ADD TASK
      </Button>
    </Box>
  );
}

export default AddTask;
