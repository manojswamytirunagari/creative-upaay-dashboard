import React, { useState } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import TaskCard from "./TaskCard";
import { useDispatch } from "react-redux";

const Column = ({ title, color, tasks = [] }) => {
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);
  const [tTitle, setTTitle] = useState("");
  const [tDesc, setTDesc] = useState("");

  const columnStatus =
    title === "To Do" ? "To Do" : title === "In Progress" ? "In Progress" : "Done";

  const addTask = () => {
    if (!tTitle.trim()) return;
    dispatch({
      type: "ADD_TASK",
      payload: {
        title: tTitle,
        description: tDesc,
        status: "To Do", // always start in To Do
        category: "Work",
        priority: "Medium",
        comments: 0,
        files: 0,
      },
    });
    setTTitle("");
    setTDesc("");
    setShowForm(false);
  };

  return (
    <Box className="column">
      <Box className="column-header">
        <Box className="column-title">
          {title} <div className={`dot ${color}`} />
        </Box>
        <Typography variant="subtitle2">{tasks.length}</Typography>
      </Box>
      <div className={`underline underline-${color}`} />

      {/* Show Add button ONLY for To Do */}
      {title === "To Do" && (
        showForm ? (
          <Box mt={2}>
            <TextField
              fullWidth
              placeholder="Task title"
              value={tTitle}
              onChange={(e) => setTTitle(e.target.value)}
              sx={{ mb: 1 }}
            />
            <TextField
              fullWidth
              placeholder="Task description"
              value={tDesc}
              onChange={(e) => setTDesc(e.target.value)}
              multiline
              rows={2}
              sx={{ mb: 1 }}
            />
            <Box display="flex" gap={1}>
              <Button variant="contained" onClick={addTask}>
                Add
              </Button>
              <Button variant="outlined" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </Box>
          </Box>
        ) : (
          <Box mt={2} mb={1}>
            <Button className="btn-ghost" fullWidth onClick={() => setShowForm(true)}>
              + Add Task
            </Button>
          </Box>
        )
      )}

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </Box>
  );
};

export default Column;
