"use client";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Stack,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

export default function NetworkPage() {
  const people = [
    { id: 1, name: "Anjali Gusain", role: "Asst. Manager HR" },
    { id: 2, name: "Tushar Kamboj", role: "Software Developer" },
    { id: 3, name: "Kanhaiya Tyagi", role: "Technical Lead" },
    { id: 4, name: "Divya Jha", role: "HR Team Lead" },
    { id: 5, name: "Kanhaiya Tyagi", role: "Technical Lead" },
    { id: 6, name: "Divya Jha", role: "HR Team Lead" },
   
  ];

  return (
    <Box maxWidth="1300px" margin="0 auto" paddingTop={3}>
      <Grid container spacing={3} alignItems="flex-start">

        {/* LEFT SECTION */}
        <Grid item xs={12} lg={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Manage my network
              </Typography>

              <Divider />

              <List>
                <ListItem>
                  <ListItemText primary="Connections" secondary="1,809" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Following & followers" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Groups" secondary="9" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Events" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Pages" secondary="247" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Newsletters" secondary="56" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* RIGHT SECTION */}
        <Grid item xs={12} lg={9}>
          <Stack spacing={3}>
            <Typography variant="h6">
              People you may know
            </Typography>

            <Grid container spacing={2}>
              {people.map((person) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={person.id}>
                  <Card>
                    <CardContent>
                      <Stack spacing={2} alignItems="center">

                        <Avatar />

                        <Typography variant="subtitle1" align="center">
                          {person.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          align="center"
                        >
                          {person.role}
                        </Typography>

                        <Button  fullWidth>
                          Connect
                        </Button>

                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

          </Stack>
        </Grid>

      </Grid>
    </Box>
  );
}