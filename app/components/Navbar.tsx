"use client";

import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  InputBase,
  Avatar,
  Stack,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import MessageIcon from "@mui/icons-material/Message";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Navbar() {
  return (
    <AppBar position="sticky" >
      <Toolbar>

        {/* Left Section */}
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h6">
            in
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            <SearchIcon />
            <InputBase placeholder="Search" />
          </Stack>
        </Stack>

        {/* Center Navigation */}
        <Box sx={{ flexGrow: 1 }} />

        <Stack direction="row" spacing={2} alignItems="center">
          <NavItem icon={<HomeIcon />} label="Home" />
          <NavItem icon={<PeopleIcon />} label="My Network" />
          <NavItem icon={<WorkIcon />} label="Jobs" />
          <NavItem icon={<MessageIcon />} label="Messaging" />
          <NavItem icon={<NotificationsIcon />} label="Notifications" />
        </Stack>

        {/* Profile */}
        <Stack direction="column" alignItems="center" spacing={0}>
          <Avatar />
          <Typography variant="caption">
            Me
          </Typography>
        </Stack>

      </Toolbar>
    </AppBar>
  );
}

function NavItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Stack direction="column" alignItems="center">
      <IconButton>
        {icon}
      </IconButton>
      <Typography variant="caption">
        {label}
      </Typography>
    </Stack>
  );
}
