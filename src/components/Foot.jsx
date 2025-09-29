import { Box, Typography } from '@mui/material'
import React from 'react'


function Foot() {
  return (
     <Box
        sx={{
          py: 4,
          bgcolor: "#1a1a1a",
          color: "gray",
          textAlign: "center",
          mt: 4,
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} Alna jas| Built with React & Material UI
        </Typography>
    </Box>
  )
}

export default Foot
