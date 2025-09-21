import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import Column from "./Column";
import FilterBar from "./FilterBar";
import { useSelector } from "react-redux";
import AddTaskModal from "./AddTaskModal";

const Dashboard = () => {
  const tasksState = useSelector((s) => s);
  const allTasks = tasksState.tasks || [];
  const filter = tasksState.filter || { priority: "All", category: "All", text: "" };

  const [modalOpen, setModalOpen] = useState(false);

  // filtering
  const applyFilter = (task) => {
    if (filter.priority !== "All" && task.priority !== filter.priority) return false;
    if (filter.category !== "All" && task.category !== filter.category) return false;
    if (filter.text && !task.title.toLowerCase().includes(filter.text.toLowerCase())) return false;
    return true;
  };

  const todo = allTasks.filter((t) => t.status === "To Do" && applyFilter(t));
  const inProgress = allTasks.filter((t) => t.status === "In Progress" && applyFilter(t));
  const done = allTasks.filter((t) => t.status === "Done" && applyFilter(t));

  return (
    <Box className="dashboard">
      <Box className="dashboard-header">
        <Typography variant="h5" fontWeight="700">
          Mobile App
        </Typography>
        <Box className="dashboard-actions">
          <FilterBar />
          <Button variant="contained" onClick={() => setModalOpen(true)}>
            + Add Task
          </Button>
        </Box>
      </Box>

      <Box className="columns">
        <Column title="To Do" color="blue" tasks={todo} />
        <Column title="In Progress" color="orange" tasks={inProgress} />
        <Column title="Done" color="green" tasks={done} />
      </Box>

      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Box>
  );
};

export default Dashboard;
