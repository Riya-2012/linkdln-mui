"use client";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Stack,
  Divider,
  IconButton,
  Button,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

export default function JobsPage() {
  return (
    <Box width="100%" paddingTop={3}>
      <Grid container justifyContent="center">
        <Grid item xs={12} xl={10}>
          <Grid container spacing={3} alignItems="flex-start">

            {/* LEFT SIDEBAR */}
            <Grid item>
              <Box width={280}>
                <Stack spacing={3}>

                  <Card elevation={2}>
                    <CardContent>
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
                    </CardContent>
                  </Card>

                  <Card elevation={2}>
                    <CardContent>
                      <Stack spacing={2}>
                        <Typography variant="subtitle1">
                          Preferences
                        </Typography>

                        <Divider />

                        <Typography variant="body2">
                          My jobs
                        </Typography>

                        <Typography variant="body2">
                          My Career Insights
                        </Typography>

                        <Divider />

                        <Button variant="outlined" fullWidth>
                          Post a free job
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>

                </Stack>
              </Box>
            </Grid>

            {/* RIGHT CONTENT */}
            <Grid item xs>
              <Stack spacing={3}>

                <Card elevation={2}>
                  <CardContent>
                    <Stack spacing={2}>
                      <Typography variant="h6">
                        Jobs based on your activity
                      </Typography>

                      <JobItem
                        title="Web Development Intern"
                        company="Innovex • Bengaluru (Remote)"
                        time="2 days ago"
                      />

                      <Divider />

                      <JobItem
                        title="Junior Web Developer Internship in Delhi, Noida"
                        company="Young India show • Noida (On-site)"
                        time="3 weeks ago"
                      />

                      <Divider />

                      <JobItem
                        title="Full Stack Development Internship in Noida"
                        company="Bricks & Pixels • Noida (On-site)"
                        time="3 weeks ago"
                      />

                      <Divider />

                      <Typography
                        variant="body2"
                        color="primary"
                        align="center"
                      >
                        Show all
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={2}>
                  <CardContent>
                    <Stack spacing={2}>
                      <Typography variant="h6">
                        Recent job searches
                      </Typography>

                      <Typography variant="body2">
                        reactjs fresher
                      </Typography>

                      <Divider />

                      <Typography variant="body2">
                        fresher reactjs developer
                      </Typography>

                      <Divider />

                      <Typography variant="body2">
                        reactjs developer
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>

              </Stack>
            </Grid>

          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

function JobItem({
  title,
  company,
  time,
}: {
  title: string;
  company: string;
  time: string;
}) {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
    >
      <Stack spacing={0.5}>
        <Typography variant="subtitle1" color="primary">
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {company}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {time}
        </Typography>
      </Stack>

      <IconButton size="small">
        <CloseIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}