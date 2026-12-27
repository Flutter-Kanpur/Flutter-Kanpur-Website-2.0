"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import QuestionCard from "@/components/communityScreen/discussionScreen/QuestionCard";
import { t, fontFamily } from "@/components/forumDiscussionsComponents/tokens";

const QUESTION_TIPS = [
  {
    title: "Summarise in the title",
    description: "One clear sentence about your problem.",
  },
  {
    title: "Explain what you tried",
    description: "Share expected vs actual behaviour.",
  },
  {
    title: "Add code or screenshots",
    description: "Snippets and error logs help others debug.",
  },
  {
    title: "Use the right tags",
    description: "So the right people find your question.",
  },
];

const sectionTitleSx = {
  fontFamily,
  fontSize: "15px",
  fontWeight: 500,
  lineHeight: "20px",
  color: "#111111",
  m: 0,
};

const AskQuestionSidebar = ({ discussions = [], tips = QUESTION_TIPS }) => (
  <Box
    component="aside"
    aria-label="Question tips and similar discussions"
    sx={{
      width: { xs: "100%", lg: "312px", xl: "330px" },
      flexShrink: 0,
      position: { lg: "sticky" },
      top: { lg: "32px" },
      bgcolor: t.surface.card,
      border: "1px solid #ECECEC",
      borderRadius: "16px",
      p: "16px",
      boxSizing: "border-box",
      boxShadow: "0px 1px 3px rgba(16, 24, 40, 0.03)",
    }}
  >
    <Box
      sx={{
        bgcolor: "#F2F5FF",
        borderRadius: "12px",
        p: "16px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          mb: "14px",
        }}
      >
        <LightbulbOutlinedIcon sx={{ fontSize: 18, color: t.text.body }} />
        <Typography component="h2" sx={sectionTitleSx}>
          Tips for a great question
        </Typography>
      </Box>

      <Stack spacing="14px">
        {tips.map((tip) => (
          <Box
            key={tip.title}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
            }}
          >
            <CheckCircleIcon
              sx={{
                fontSize: 16,
                color: t.colors.primary[500],
                mt: "2px",
                flexShrink: 0,
              }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily,
                  fontSize: "13.5px",
                  fontWeight: 500,
                  lineHeight: "18px",
                  color: "#111111",
                }}
              >
                {tip.title}
              </Typography>
              <Typography
                sx={{
                  fontFamily,
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "17px",
                  color: t.text.body,
                  mt: "2px",
                }}
              >
                {tip.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>

    <Box sx={{ mt: "22px" }}>
      <Typography component="h2" sx={sectionTitleSx}>
        Similar discussions
      </Typography>
      <Typography
        sx={{
          fontFamily,
          fontSize: "12px",
          fontWeight: 400,
          lineHeight: "17px",
          color: t.text.body,
          mt: "2px",
        }}
      >
        Your question may already have an answer.
      </Typography>

      <Stack spacing="12px" sx={{ mt: "14px" }}>
        {discussions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </Stack>
    </Box>
  </Box>
);

export default AskQuestionSidebar;
