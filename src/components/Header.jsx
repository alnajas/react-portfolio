import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { MdOutgoingMail } from "react-icons/md";
import Message from './Message';
import { Tooltip } from '@mui/material';


function Header() {
  return (
        <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'black'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
           
          </IconButton>
          <Typography variant="h4" component="div" sx={{ flexGrow: 1 }}>
            Alna Jas C J
          </Typography>
         <Toolbar sx={{display:'flex',justifyContent:'space-between'}}>
            <Box sx={{display:'flex',gap:3}}>
                <Tooltip title={
    <span style={{ fontSize: "1.2rem", padding: "6px 12px" }}>
      hey...Just Scroll⬇️
    </span>
  }> <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            About
          </Typography></Tooltip>
          
              <Tooltip title={
    <span style={{ fontSize: "1.2rem", padding: "6px 12px" }}>
      alnajas0707@gmail.com
    </span>
  }> <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Contact
          </Typography></Tooltip>
           <Message/>
            </Box>
         </Toolbar>
         
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header
