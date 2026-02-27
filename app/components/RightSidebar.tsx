"use client";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

export default function RightSidebar() {
  return (
    <Card variant="elevation">
      <CardContent>

        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6">
            LinkedIn News
          </Typography>

          <IconButton size="small">
            <MoreHorizIcon fontSize="small" />
          </IconButton>
        </Stack>


        {/* News List */}
        <Stack spacing={1}>
          <Typography variant="body2">
            H-1B approvals plunge — 1,652 readers
          </Typography>

          <Typography variant="body2">
            Rupee falls to record low — 984 readers
          </Typography>

          <Typography variant="body2">
            Indian exports to US decline — 850 readers
          </Typography>

          <Typography variant="body2">
            Gold, silver ETFs sparkle — 610 readers
          </Typography>

          <Typography variant="body2" color="primary">
            Show more
          </Typography>
        </Stack>

      </CardContent>
    </Card>
  );
}