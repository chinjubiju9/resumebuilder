import React from "react";
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  Paper,
} from "@mui/material";
import {
  Description as DescriptionIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";
import { styled } from "@mui/system";
import { Link } from "react-router-dom";


// Hero Section with background
const HeroSection = styled(Box)({
  backgroundImage:
    "url('https://cdn.pixabay.com/photo/2017/05/19/12/40/beard-2326422_1280.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  textAlign: "center",
});

// Parallax Image Section
const ParallaxSection = styled(Box)({
  backgroundImage:
    "url('https://cdn.pixabay.com/photo/2017/01/14/10/56/people-1979261_1280.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  height: "400px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  textAlign: "center",
});

function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection>
        <Container>
          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Designed to get hired
          </Typography>
          <Link to={'/resumeGenerator'}>
          <Button variant="contained" color="secondary" size="large">
            MAKE YOUR RESUME
          </Button>
          </Link>
        </Container>
      </HeroSection>

   {/* Tools Section */}
<Box py={8}>
  <Container>
    <Typography variant="h4" align="center" gutterBottom>
      Tools
    </Typography>

    <Box
      display="flex"
      alignItems="flex-start"
      justifyContent="space-between"
      gap={4}
      flexWrap="nowrap" // prevent wrapping
      mt={4}
    >
      {/* Left Side - Text */}
      <Box flex="1">
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Resume
        </Typography>
        <Typography paragraph>
          Create unlimited new resumes and easily edit them afterwards.
        </Typography>

        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Cover Letters
        </Typography>
        <Typography paragraph>
          Easily write professional cover letters.
        </Typography>

        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Jobs
        </Typography>
        <Typography paragraph>
          Automatically receive new and relevant job postings.
        </Typography>

        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Applications
        </Typography>
        <Typography paragraph>
          Effortlessly manage and track your job applications in an organized manner.
        </Typography>
      </Box>

      {/* Right Side - Single Image */}
      <Box flex="1" textAlign="center">
        <img
          src="https://cdn.pixabay.com/photo/2021/09/15/15/49/resume-6627200_1280.jpg"
          alt="Tools Illustration"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        />
      </Box>
    </Box>
  </Container>
</Box>


      {/* Parallax Section */}
      <ParallaxSection></ParallaxSection>

      

      
    </div>
  );
}

export default LandingPage;
