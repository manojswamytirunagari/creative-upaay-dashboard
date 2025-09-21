import React from "react";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

const Sidebar = () => {
  return (
    <Box className="sidebar">
      <Typography variant="h6" className="sidebar-title">
        Project M.
      </Typography>

      <List className="sidebar-menu">
        <ListItem button>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Messages" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Tasks" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Members" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Settings" />
        </ListItem>
      </List>

      <Typography variant="subtitle2" className="sidebar-section">
        MY PROJECTS
      </Typography>
      <List className="sidebar-projects">
        <ListItem button selected>
          <ListItemText primary="Mobile App" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Website Redesign" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Design System" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Wireframes" />
        </ListItem>
      </List>

      <Box className="sidebar-note">
        <Typography variant="body2">
          We don’t have any notice for you, till then you can share your
          thoughts with your peers.
        </Typography>
        <button className="btn-message">Write a message</button>
      </Box>
    </Box>
  );
};

export default Sidebar;
