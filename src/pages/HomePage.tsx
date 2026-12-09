import helloVideo from "@/assets/Hello.mp4";
import VideoWithOverlay from "@/components/VideoWithOverlay";
import { Contacts, School, Work, WorkHistory } from "@mui/icons-material";
import { Box, Button, Divider, Fade, Stack, Typography } from "@mui/material";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <Fade in timeout={1000}>
      <Box
        component="section"
        sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}
      >
        <Typography
          component="h1"
          sx={{
            position: "absolute",
            width: 1,
            height: 1,
            p: 0,
            m: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            border: 0,
            whiteSpace: "nowrap",
          }}
        >
          Konstantinos Andreou - Full-Stack Software Developer
        </Typography>
        <VideoWithOverlay
          videoSrc={helloVideo}
          title="Hello, I'm Konstantinos"
          subtitle="🖥️ Software Engineer | 💡 Electrical Engineer"
        >
          <Box
            sx={{ position: "absolute", bottom: 100, left: "0", width: "100%" }}
          >
            <Stack
              sx={{
                justifyContent: "center",
                flexWrap: "wrap",
                rowGap: 1,
              }}
              direction="row"
              spacing={{ xs: 0.5, md: 3, lg: 5 }}
              divider={<Divider orientation="vertical" flexItem />}
            >
              <Button
                variant="contained"
                href="#projects"
                type="button"
                startIcon={<Work />}
              >
                Projects
              </Button>
              <Button
                variant="contained"
                href="#experience"
                type="button"
                startIcon={<WorkHistory />}
              >
                Experience
              </Button>
              <Button
                variant="contained"
                href="#education"
                type="button"
                startIcon={<School />}
              >
                Education
              </Button>
              <Button
                variant="contained"
                href="#contactme"
                type="button"
                startIcon={<Contacts />}
              >
                Contact
              </Button>
            </Stack>
          </Box>
        </VideoWithOverlay>
      </Box>
    </Fade>
  );
};

export default HomePage;
