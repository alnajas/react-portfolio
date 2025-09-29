import React from "react";
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Typography,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";

const ProjectCard = ({ title, subheader, image, description, techStack = [], link }) => {
  return (
    <Card sx={{ maxWidth: 345, borderRadius: "16px", bgcolor: "#1e1e1e", color: "white" }}>
      
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }}>
            {title?.charAt(0).toUpperCase() || "P"}
          </Avatar>
        }
        title={title}
        subheader={subheader}
        sx={{ color: "white" }}
      />

     
      {image && (
        <CardMedia
          component="img"
          height="180"
          image={image}
          alt={title}
          sx={{ borderRadius: "8px", objectFit: "cover" }}
        />
      )}

      <CardContent>
        <Typography variant="body2" sx={{ color: "gray", mb: 2 }}>
          {description}
        </Typography>

      
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {techStack.map((tech, index) => (
            <Chip
              key={index}
              label={tech}
              size="small"
              sx={{ bgcolor: "#2d2d2d", color: "white" }}
            />
          ))}
        </Stack>
      </CardContent>

     
      <CardActions>
        <IconButton aria-label="add to favorites" sx={{ color: "white" }}>
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share" sx={{ color: "white" }}>
          <ShareIcon />
        </IconButton>

        {link && (
          <Button
            size="small"
            href={link}
            target="_blank"
            sx={{
              marginLeft: "auto",
              borderColor: "white",
              color: "white",
              textTransform: "none",
              "&:hover": { bgcolor: "white", color: "black" },
            }}
            variant="outlined"
          >
            View Project
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
