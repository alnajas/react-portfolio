import React from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { MdOutgoingMail } from "react-icons/md";
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'gray',
  color:'inherit',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
function Message() {
     const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <div>
      <Button color="inherit" onClick={handleOpen}>
  <MdOutgoingMail size={32} /> 
</Button>
<Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
               <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField
        hiddenLabel
        id="filled-hidden-label-normal"
        placeholder='Enter Mail id'
        variant="standard"
       
      />
      <TextField
        hiddenLabel
        id="filled-hidden-label-normal"
     placeholder='Enter the message'
        variant="standard"
      />
      <Button variant='contained'> Send</Button>
    </Stack>
        </Box>
      </Modal>
    </div>
  )
}

export default Message
