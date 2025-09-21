import React from "react";
import { Box, TextField, MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

export default function FilterBar() {
  const dispatch = useDispatch();
  const filter = useSelector(s => s.filter || { priority: "All", category: "All", text: "" });

  const onPriority = (e) => dispatch({ type: "FILTER_TASKS", payload: { priority: e.target.value } });
  const onCategory = (e) => dispatch({ type: "FILTER_TASKS", payload: { category: e.target.value } });
  const onText = (e) => dispatch({ type: "FILTER_TASKS", payload: { text: e.target.value } });

  return (
    <Box display="flex" gap={2} alignItems="center">
      <TextField size="small" placeholder="Search" value={filter.text} onChange={onText} sx={{ minWidth: 240 }} />
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Category</InputLabel>
        <Select value={filter.category} label="Category" onChange={onCategory}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Work">Work</MenuItem>
          <MenuItem value="Personal">Personal</MenuItem>
          <MenuItem value="Urgent">Urgent</MenuItem>
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Priority</InputLabel>
        <Select value={filter.priority} label="Priority" onChange={onPriority}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
