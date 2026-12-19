"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { t, figma, fontFamily } from "@/components/browseProjectsComponents/tokens";

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function TeamMemberCard({ member }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(member.photo) && !imgFailed;

  return (
    <Box sx={{ minWidth: 0 }}>
      <Box
        sx={{
          width: "100%",
          aspectRatio: "1 / 1",
          borderRadius: "20px",
          overflow: "hidden",
          bgcolor: t.surface.placeholder,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {showPhoto ? (
          <Box
            component="img"
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <Typography
            component="span"
            aria-hidden="true"
            sx={{
              fontFamily,
              fontSize: "24px",
              fontWeight: 600,
              color: figma.ink,
              userSelect: "none",
            }}
          >
            {getInitials(member.name)}
          </Typography>
        )}
      </Box>

      <Typography
        sx={{
          mt: "8px",
          fontFamily,
          fontSize: "14px",
          lineHeight: "20px",
          fontWeight: 500,
          color: figma.ink,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={member.name}
      >
        {member.name}
      </Typography>

      <Typography
        sx={{
          fontFamily,
          fontSize: "12px",
          lineHeight: "18px",
          fontWeight: 400,
          color: "#8C8C8C",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={member.role}
      >
        {member.role}
      </Typography>
    </Box>
  );
}

const GRID_SX = {
  display: "grid",
  gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
  columnGap: "16px",
  rowGap: "32px",
  "@media (max-width: 900px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
  "@media (max-width: 600px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
};

export default function TeamGrid({ members, loading }) {
  return (
    <Box component="section" sx={{ mt: "64px" }}>
      <Typography
        component="h2"
        sx={{
          fontFamily,
          fontSize: "20px",
          lineHeight: "28px",
          fontWeight: 600,
          color: figma.ink,
          mb: "24px",
        }}
      >
        Meet Our Team
      </Typography>

      {loading ? (
        <Box sx={GRID_SX}>
          {Array.from({ length: 6 }).map((_, idx) => (
            <Box key={`team-skel-${idx}`} sx={{ minWidth: 0 }}>
              <Skeleton
                variant="rounded"
                sx={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: "1 / 1",
                  borderRadius: "20px",
                }}
              />
              <Skeleton width="75%" height={20} sx={{ mt: "8px" }} />
              <Skeleton width="55%" height={16} />
            </Box>
          ))}
        </Box>
      ) : members.length === 0 ? (
        <Typography
          sx={{
            fontFamily,
            fontSize: "14px",
            lineHeight: "20px",
            color: t.text.body,
          }}
        >
          No team members to show yet.
        </Typography>
      ) : (
        <Box sx={GRID_SX}>
          {members.map((member) => (
            <TeamMemberCard key={member.id || member.uid} member={member} />
          ))}
        </Box>
      )}
    </Box>
  );
}
