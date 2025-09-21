import React, { useState } from "react";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AddTaskModal from "./components/AddTaskModal";
import "./App.css";

function App() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <Box className="app-layout">
      <Sidebar />

      <Box className="main-content">
        <Navbar onAddClick={() => setAddOpen(true)} />
        <Dashboard />
      </Box>

      <AddTaskModal open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
}

export default App;
