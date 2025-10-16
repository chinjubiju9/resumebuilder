import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
} from "@mui/material";

function Footer() {
  return (
    <div>
      {/* Footer */}
            <Box py={4} bgcolor="grey.900" color="white" textAlign="center">
              <Container>
                <Typography>© 2025 rBuilder. All rights reserved.</Typography>
              </Container>
            </Box>
      
    </div>
  )
}

export default Footer
