"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { t, fontFamily } from "@/components/forumDiscussionsComponents/tokens";

const AskQuestionHeader = ({
  parentLabel = "Forum Discussions",
  parentHref = "/explore/forum-discussions",
  title = "Ask a question",
  subtitle = "Share your problem with the community. Clear, detailed questions get faster and better answers.",
}) => (
  <Box component="header">
    <Box
      component="nav"
      aria-label="Breadcrumb"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "12px",
        lineHeight: "16px",
        mb: "6px",
      }}
    >
      <Typography
        component={Link}
        href={parentHref}
        sx={{
          fontFamily,
          fontSize: "12px",
          fontWeight: 400,
          color: t.text.link,
          textDecoration: "none",
          "&:hover": { textDecoration: "underline" },
        }}
      >
        {parentLabel}
      </Typography>
      <Typography
        component="span"
        aria-hidden
        sx={{ fontFamily, fontSize: "12px", color: t.text.muted }}
      >
        /
      </Typography>
      <Typography
        component="span"
        sx={{ fontFamily, fontSize: "12px", color: t.text.body }}
      >
        {title}
      </Typography>
    </Box>

    <Typography
      component="h1"
      sx={{
        fontFamily,
        fontSize: { xs: "20px", md: "22px" },
        fontWeight: 700,
        lineHeight: "28px",
        color: t.text.heading,
        m: 0,
      }}
    >
      {title}
    </Typography>

    <Typography
      sx={{
        fontFamily,
        fontSize: "13px",
        lineHeight: "20px",
        fontWeight: 400,
        color: t.text.body,
        mt: "2px",
      }}
    >
      {subtitle}
    </Typography>
  </Box>
);

export default AskQuestionHeader;
