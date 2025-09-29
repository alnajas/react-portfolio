// import React from "react";
// import Box from "@mui/material/Box";
// import Stack from "@mui/material/Stack";
// import Typography from "@mui/material/Typography";
// import Fab from "@mui/material/Fab";
// import { FaCloudArrowDown } from "react-icons/fa6";
// import About from "./About";
// import ProjectCard from "../components/ProjectCard";
// import { motion } from "framer-motion";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
// import { Pagination, Navigation } from "swiper/modules";
// import ImageList from '@mui/material/ImageList';
// import ImageListItem from '@mui/material/ImageListItem';
// import Contact from "./Contact";



// function LandingPage() {
  
//     const projects = [
//     {
//       title: "Bank Website",
//       subheader: "2025",
//       image: "/bankimage.png",
//       description: "A Banking website where transaction done ",
//       techStack: ["JavaScript", "Tailwind", "Localstorage"],
//       link: "",
//     },
//     {
//       title: "MOVIE SEARCH API",
//       subheader: "2025",
//       image: "/Screenshot%202025-09-28%20112328.png",
//       description: "Movie search web using API fetching",
//       techStack: ["JavaScript", "API", "Tailwind", "Swiper.js"],
//       link: "https://movie-ticket-booking-plum.vercel.app",
//     },
//      {
//       title: "Travelling website",
//       subheader: "2025",
//       image: "/travel.png",
//       description: "Movie search web using API fetching",
//       techStack: ["HTML", "CSS", "Bootstrap"],
//       link: "https://alnajas.github.io/travel/",
//     },
//      {
//       title: "Bank Website",
//       subheader: "2025",
//       image: "/bankimage.png",
//       description: "A Banking website where transaction done ",
//       techStack: ["JavaScript", "Tailwind", "Localstorage"],
//       link: "",
//     },
//    {
//       title: "Bank Website",
//       subheader: "2025",
//       image: "/bankimage.png",
//       description: "A Banking website where transaction done ",
//       techStack: ["JavaScript", "Tailwind", "Localstorage"],
//       link: "",
//     },
//   ];

//   return (
//     <div style={{ backgroundColor: "black" }}>
    
//       <Box
//         sx={{
         
//           backgroundImage:
//             "url('https://wallpapers.com/images/hd/design-black-background-1920-x-1080-o3yd8dvwst5nrom1.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           minHeight: "100vh",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           px: { xs: 2, md: 6 },
//         }}
//       >
//         <Stack
//           direction={{ xs: "column", md: "row" }}
//           spacing={6}
//           sx={{ width: "100%", maxWidth: "1200px" }}
//         >
          
//           <motion.div
//             initial={{ x: -80, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ duration: 1 }}
//             style={{ flex: 1, color: "white" }}
//           >
//             <Typography variant="h3" fontWeight="bold" gutterBottom>
//               MERN STACK DEVELOPER
//             </Typography>

//             <Typography variant="subtitle1" gutterBottom sx={{ lineHeight: 1.7 }}>
//               Passionate about building modern web applications with React, Node.js,
//               Express, and MongoDB. Skilled in designing responsive UIs and creating
//               seamless user experiences.
//             </Typography>

//             <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
//               <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//                 <Fab variant="extended" color="primary">
//                   Explore
//                 </Fab>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//                 <Fab
//                   variant="extended"
//                   component="a"
//                   href="/Alna%20Jas%20C%20J.pdf"
//                   target="_blank"
//                   sx={{ bgcolor: "white", color: "black", fontWeight: "bold" }}
//                 >
//                   <FaCloudArrowDown style={{ marginRight: 8 }} />
//                   Download CV
//                 </Fab>
//               </motion.div>
//             </Stack>
//           </motion.div>

          
//           <motion.div
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 1 }}
//             style={{
//               flex: 1,
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//             }}
//           >
//             <motion.img
//               src="https://cdn3.iconfinder.com/data/icons/avatars-collection/256/23-1024.png"
//               alt="Landing Illustration"
//               style={{
//                 borderRadius: "16px",
//                 maxWidth: "80%",
//                 boxShadow: "0px 8px 24px rgba(0,0,0,0.6)",
//               }}
//               whileHover={{ scale: 1.05 }}
//               transition={{ type: "spring", stiffness: 200 }}
//             />
//           </motion.div>
//         </Stack>
//       </Box>


//       <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: "#121212" }}>
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           viewport={{ once: true }}
//         >
//           <About />
//         </motion.div>
//       </Box>

//       <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: "black" }}>
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           viewport={{ once: true }}
//         >
//           <Typography
//             variant="h4"
//             fontWeight="bold"
//             gutterBottom
//             color="white"
//             sx={{ mb: 4 }}
//           >
//             Projects
//           </Typography>
           
// <Swiper
//   modules={[Pagination, Navigation]}
//   spaceBetween={30}
//   slidesPerView={1}
//   pagination={{ clickable: true }}
//   navigation={true}
//   breakpoints={{
//     640: { slidesPerView: 1 },
//     768: { slidesPerView: 2 },
//     1024: { slidesPerView: 3 },
//   }}
//   style={{ paddingBottom: "40px" }}
// >
//   {projects.map((project, index) => (
//     <SwiperSlide key={index}>
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: index * 0.2 }}
//         viewport={{ once: true }}
//       >
//         <ProjectCard {...project} />
//       </motion.div>
//     </SwiperSlide>
//   ))}
// </Swiper>


//         </motion.div>
//       </Box>

// <Contact/>
     
      
      
//     </div>
//   );
// }

// export default LandingPage;


