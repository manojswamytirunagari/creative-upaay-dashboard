import React from "react";
import {
  Card,
  Typography,
  Box,
  Avatar,
  AvatarGroup,
  Button,
  IconButton,
} from "@mui/material";
import { useDispatch } from "react-redux";
import DeleteIcon from "@mui/icons-material/Delete";

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();

  const moveTask = (newStatus) => {
    dispatch({ type: "MOVE_TASK", payload: { id: task.id, status: newStatus } });
  };

  const deleteTask = () => {
    dispatch({ type: "DELETE_TASK", payload: task.id });
  };

  const nextStatus =
    task.status === "To Do"
      ? "In Progress"
      : task.status === "In Progress"
      ? "Done"
      : null;

  const prevStatus =
    task.status === "Done"
      ? "In Progress"
      : task.status === "In Progress"
      ? "To Do"
      : null;

  return (
    <Card className="task-card">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography
          variant="caption"
          className={`priority ${task.priority.toLowerCase()}`}
        >
          {task.priority}
        </Typography>
        {/* Delete only if in To Do */}
        {task.status === "To Do" && (
          <IconButton size="small" onClick={deleteTask}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Typography variant="subtitle1" fontWeight="bold">
        {task.title}
      </Typography>
      <Typography variant="body2" color="textSecondary">
        {task.description}
      </Typography>

      <Box className="task-footer">
        <AvatarGroup max={3}>
          <Avatar src="/assets/avatar1.png" />
          <Avatar src="/assets/avatar2.png" />
          <Avatar src="/assets/avatar3.png" />
        </AvatarGroup>
        <Typography variant="caption">{task.comments} comments</Typography>
        <Typography variant="caption">{task.files} files</Typography>
      </Box>

      {/* Navigation Buttons */}
      <Box display="flex" justifyContent="space-between" mt={1}>
        {prevStatus && (
          <Button
            size="small"
            variant="outlined"
            onClick={() => moveTask(prevStatus)}
          >
            ← Back
          </Button>
        )}
        {nextStatus && (
          <Button
            size="small"
            variant="contained"
            onClick={() => moveTask(nextStatus)}
          >
            Next →
          </Button>
        )}
      </Box>
    </Card>
  );
};

export default TaskCard;
