import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CssBaseline,
} from "@mui/material";

function App() {
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");

  return (
    <>
      <CssBaseline />

      <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
        <Container maxWidth="sm" style={{ paddingTop: "40px" }}>
          <Typography variant="h4" gutterBottom>
            Student Profile Manager
          </Typography>

          <Card>
            <CardContent>
              <TextField
                fullWidth
                label="Student Name"
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <TextField
                fullWidth
                label="Branch"
                margin="normal"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              />

              <Button
                variant="contained"
                sx={{ mt: 2 }}
              >
                Save Profile
              </Button>
            </CardContent>
          </Card>

          {name && branch && (
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6">Saved Profile</Typography>
                <Typography>Name: {name}</Typography>
                <Typography>Branch: {branch}</Typography>
              </CardContent>
            </Card>
          )}
        </Container>
      </div>
    </>
  );
}

export default App;
