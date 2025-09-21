import React, { useState } from "react";
import { Modal, Box, Typography, TextField, Button, MenuItem } from "@mui/material";
import { useDispatch } from "react-redux";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 460,
  bgcolor: 'background.paper',
  borderRadius: 12,
  boxShadow: 24,
  p: 3
};

export default function AddTaskModal({ open, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('To Do');
  const [priority, setPriority] = useState('Medium');
  const dispatch = useDispatch();

  const submit = () => {
    if (!title.trim()) { alert("Enter title"); return; }
    dispatch({
      type: "ADD_TASK",
      payload: { title, description, status, priority, category: "Work", comments: 0, files: 0 }
    });
    setTitle(''); setDescription(''); setStatus('To Do'); setPriority('Medium');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" mb={2}>Add New Task</Typography>
        <TextField label="Title" value={title} fullWidth onChange={(e) => setTitle(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Description" value={description} fullWidth multiline rows={3} onChange={(e) => setDescription(e.target.value)} sx={{ mb: 2 }} />
        <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ mb: 2 }} fullWidth>
          <MenuItem value="To Do">To Do</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Done">Done</MenuItem>
        </TextField>
        <TextField select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)} sx={{ mb: 2 }} fullWidth>
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </TextField>

        <Box display="flex" justifyContent="flex-end" gap={1}>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={submit}>Add Task</Button>
        </Box>
      </Box>
    </Modal>
  );
}
