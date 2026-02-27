"use client";

import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function LeftSidebar() {
  return (
    <Card variant="elevationCard" >
      <CardContent>

        {/* Profile Section */}
        <Stack spacing={1} alignItems="center">
          <Avatar src="/avatar.jpg" />

          <Typography variant="h6">
            Riya Sharma
          </Typography>

          <Typography variant="body2" color="text.secondary">
            MERN Stack & Frontend Developer
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Delhi
          </Typography>
        </Stack>

        <Divider />

        {/* Analytics Section */}
        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              Profile viewers
            </Typography>
            <Typography variant="body2" color="primary">
              182
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              Post impressions
            </Typography>
            <Typography variant="body2" color="primary">
              1
            </Typography>
          </Stack>
        </Stack>

        <Divider />

        {/* Saved Section */}
        <List dense>
          <ListItem>
            <ListItemText primary="Saved Items" />
          </ListItem>

          <ListItem>
            <ListItemText primary="Groups" />
          </ListItem>

          <ListItem>
            <ListItemText primary="Events" />
          </ListItem>

          <ListItem>
            <ListItemText primary="Newsletters" />
          </ListItem>
        </List>

      </CardContent>
    </Card>
  );
}