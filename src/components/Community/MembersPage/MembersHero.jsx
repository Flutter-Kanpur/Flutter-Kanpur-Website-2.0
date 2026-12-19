"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { t, figma, fontFamily } from "@/components/browseProjectsComponents/tokens";

export default function MembersHero() {
  return (
    <Box>
      <Typography
        component="h1"
        sx={{
          fontFamily,
          fontSize: "60px",
          lineHeight: "80px",
          fontWeight: 700,
          color: figma.ink,
          maxWidth: "60%",
          "@media (max-width: 900px)": {
            maxWidth: "85%",
          },
          "@media (max-width: 600px)": {
            maxWidth: "100%",
            fontSize: "36px",
            lineHeight: "44px",
          },
        }}
      >
        The People Driving Flutter
        <Box
          component="br"
          sx={{
            display: "inline",
            "@media (max-width: 600px)": { display: "none" },
          }}
        />{" "}
        Kanpur Forward
      </Typography>

      <Box
        sx={{
          mt: "24px",
          maxWidth: "68%",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          "@media (max-width: 900px)": {
            maxWidth: "90%",
          },
          "@media (max-width: 600px)": {
            maxWidth: "100%",
          },
        }}
      >
        <Typography
          sx={{
            fontFamily,
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
            color: t.text.body,
          }}
        >
          Flutter Kanpur is powered by a passionate group of developers,
          designers, organizers, and mentors who believe in building a strong
          and inclusive Flutter ecosystem. Our team works behind the scenes to
          organize events, curate technical content, manage community
          initiatives, and create meaningful learning opportunities for
          developers at every stage of their journey.
        </Typography>

        <Typography
          sx={{
            fontFamily,
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
            color: t.text.body,
          }}
        >
          From hosting workshops and hackathons to reviewing project submissions
          and mentoring beginners, the team is committed to fostering
          collaboration, innovation, and continuous growth. Together, we aim to
          create a platform where learning is practical, contributions are
          recognized, and every member feels empowered to grow.
        </Typography>
      </Box>
    </Box>
  );
}
