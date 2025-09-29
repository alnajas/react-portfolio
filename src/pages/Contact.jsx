import React from 'react'
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Box, Button, Stack } from '@mui/material';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';


const itemData = [
  {
    img: '/bankimage.png',
    title: '',
  },
  {
    img: '/Screenshot%202025-09-28%20112328.png',
    title: 'Kitchen',
  },
  {
    img: '/Screenshot%202025-09-28%20174220.png',
    title: '',
  },
  {
    img: '/Screenshot%202025-09-28%20174058.png',
    title: 'Kitchen',
  },
{
    img: '/Screenshot%202025-09-28%20174335.png',
    title: '',
  },
  {
    img: '/travel.png',
    title: 'Kitchen',
  },
{
    img: '/travel1.png',
    title: '',
  },
  {
    img: '/Screenshot%202025-09-28%20175033.png',
    title: 'Kitchen',
  },
{
    img: '/travel1.png',
    title: '',
  },
  {
    img: '/Screenshot%202025-09-28%20112328.png',
    title: 'Kitchen',
  },
  {
    img: '/bankimage.png',
    title: '',
  },
  {
    img: '/Screenshot%202025-09-28%20112328.png',
    title: 'Kitchen',
  },
];

function Contact() {
  return (
    <Box >

        
        <Stack direction={'row'} spacing={4}sx={{color:'black',p:5}}>
           <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 800,
          height: 600,
          mb:20,
         
        },
      }}
    >
        
    <Paper
  elevation={0}
  sx={{
    bgcolor: 'black',
    color: 'white',
    p: 4,
    borderRadius: 2,
    textAlign: 'center',
    width: '100%',
    maxWidth: 600,
    mx: 'auto',
  }}
>
  <Typography variant="h3" gutterBottom>
    Contact
  </Typography>
  <Typography variant="subtitle1" gutterBottom>
    Feel free to reach out! I&apos;d love to hear from you.
  </Typography>

  <Box
    component="form"
    sx={{
      mt: 3,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
    }}
  >
    <TextField
      label="Name"
      variant="outlined"
      fullWidth
      InputLabelProps={{ style: { color: 'white' } }}
      InputProps={{
        style: { color: 'white' },
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          '& fieldset': { borderColor: 'white' },
          '&:hover fieldset': { borderColor: 'gray' },
          '&.Mui-focused fieldset': { borderColor: 'white' },
        },
      }}
    />

    <TextField
      label="Email"
      variant="outlined"
      fullWidth
      InputLabelProps={{ style: { color: 'white' } }}
      InputProps={{
        style: { color: 'white' },
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          '& fieldset': { borderColor: 'white' },
          '&:hover fieldset': { borderColor: 'gray' },
          '&.Mui-focused fieldset': { borderColor: 'white' },
        },
      }}
    />

    <TextField
      label="Message"
      variant="outlined"
      fullWidth
      multiline
      rows={4}
      InputLabelProps={{ style: { color: 'white' } }}
      InputProps={{
        style: { color: 'white' },
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          '& fieldset': { borderColor: 'white' },
          '&:hover fieldset': { borderColor: 'gray' },
          '&.Mui-focused fieldset': { borderColor: 'white' },
        },
      }}
    />

    <Button variant="contained" color="primary" sx={{ mt: 2 }}>
      Send Message
    </Button>
  </Box>
</Paper>

     
    </Box>
             <ImageList sx={{ width: 800, height: 600 ,mb:20}} variant="woven" cols={3} gap={8}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=161&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=161&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
        </Stack>
    </Box>
    
  )
}

export default Contact
