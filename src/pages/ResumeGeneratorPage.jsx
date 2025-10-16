import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
} from "@mui/material";
import {
  Description as DescriptionIcon,
  Download as DownloadIcon,
  
} from "@mui/icons-material";
import { Link } from "react-router-dom";



function ResumeGeneratorPage() {
  return (
    <div>
      {/* Resume Generator Section */}
      <Box py={8} bgcolor="grey.100">
        <Container>
          <Typography variant="h4" align="center" gutterBottom>
            Create a job-winning Resume in minutes
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {/* Step 1 */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={3}
                sx={{ p: 4, textAlign: "center", height: "100%" }}
              >
                <DescriptionIcon sx={{ fontSize: 50, color: "primary.main" }} />
                <Typography variant="h6" fontWeight="bold" mt={2}>
                  Add your information
                </Typography>
                <Typography color="text.secondary" paragraph>
                  Add pre-written examples to each section
                </Typography>
                <Typography fontWeight="bold">Step 1</Typography>
              </Paper>
            </Grid>

            {/* Step 2 */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={3}
                sx={{ p: 4, textAlign: "center", height: "100%" }}
              >
                <DownloadIcon sx={{ fontSize: 50, color: "error.main" }} />
                <Typography variant="h6" fontWeight="bold" mt={2}>
                  Download your Resume
                </Typography>
                <Typography color="text.secondary" paragraph>
                  Download and start applying
                </Typography>
                <Typography fontWeight="bold">Step 2</Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Start Button */}
          <Box textAlign="center" mt={4}>
             <Link to={'/form'}>
            <Button variant="contained" color="primary" size="large">
              LET'S START
            </Button>
            </Link>
          </Box>
        </Container>
      </Box>
    </div>
  );
}

export default ResumeGeneratorPage;
