import React from 'react'
import { Container, Typography, Stack, Avatar, Box, Divider } from "@mui/material";
import { FaUser } from "react-icons/fa";
import { FaCode } from "react-icons/fa"; 
import TextCursor from './TextCursor';
function About() {
     const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      school: "APJ Abdul Kalam Technological University",
      year: "2025",
    },
    {
      degree: "Computer Science",
      school: "N.H.S.S",
      year: "2021",
    },
  ];
  return (
    <Container sx={{ py: 8 }}>
      <Box sx={{ bgcolor: "#121212", color: "white" }}>
      <Container>
         {/* Left Title */}
          <Typography variant="h4" fontWeight="bold" gutterBottom>
           
<TextCursor
  text="Hello!"
  delay={0.01}
  spacing={80}
  followMouseDirection={true}
  randomFloat={true}
  exitDuration={0.3}
  removalInterval={20}
  maxPoints={10}
/>About Me

          </Typography>
        <Stack direction="row" spacing={4} alignItems="flex-start">
         

          {/* Right Content */}
          <Box>
            <Stack direction="row" spacing={2} mb={3}>
              <Box sx={{ color: "cyan", fontSize: "1.5rem", mt: 0.5 }}>
                <FaUser />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  Hi, I’m Alna Jas C J
                </Typography>
                <Typography variant="body2" color="gray">
                  I’m building this app with React and Material UI. 
                 Dedicated and energetic graduate with high learning motivation day by day to go ahead further in life. Essential
responsibility as well as curious with a desire to broaden vistas and gain useful experience. Organisational skills,
reliability are some qualities that make for quite vast ability in both helping in multiplying prioritization in an apt
and positive approach and always ready to stretch beyond the call of duty and accept more tasks in the direction of
team victory
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
<Divider></Divider>
      <Box sx={{ bgcolor: "#121212", color: "white", py: 6 }}>
      <Container>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          EDUCATION
        </Typography>

        <Stack spacing={4}>
          {educationData.map((edu, index) => (
            <Stack key={index} direction="row" spacing={2} alignItems="flex-start">
              {/* Icon */}
              <Box sx={{ color: "cyan", fontSize: "1.5rem", mt: 0.5 }}>
                <FaCode />
              </Box>

              {/* Degree details */}
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {edu.degree}
                </Typography>
                <Typography variant="body2" color="gray">
                  {edu.school} / Graduated: {edu.year}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Container>
    </Box>
    </Container>
  )
}

export default About


