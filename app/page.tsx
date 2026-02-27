"use client";

import { Box, Grid } from "@mui/material";
import LeftSidebar from "./Components/LeftSidebar";
import Feed from "./Components/Feed";
import RightSidebar from "./Components/RightSidebar";

export default function Home() {
  return (
    <Box
      maxWidth="1280px"
      margin="0 auto"
      paddingTop={2}
    >
      <Grid container spacing={3} alignItems="flex-start">

        <Grid item xs={12} md={3}>
          <LeftSidebar />
        </Grid>

        <Grid item xs={12} md={6}>
          <Feed />
        </Grid>

        <Grid item xs={12} md={3}>
          <RightSidebar />
        </Grid>

      </Grid>
    </Box>
  );
}