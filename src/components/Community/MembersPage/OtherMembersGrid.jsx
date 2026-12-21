"use client";

import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { ShowMoreButton } from "@/components/browseProjectsComponents";
import { t, figma, fontFamily } from "@/components/browseProjectsComponents/tokens";

const GRID_SX = {
  display: "grid",
  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
  columnGap: "16px",
  rowGap: "36px",
  "@media (max-width: 900px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
  "@media (max-width: 600px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
};

export default function OtherMembersGrid({
  members,
  loading,
  loadingMore,
  hasMore,
  onLoadMore,
}) {
  return (
    <Box component="section" sx={{ mt: "96px" }}>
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
        Other members
      </Typography>

      {loading ? (
        <Box sx={GRID_SX}>
          {Array.from({ length: 15 }).map((_, idx) => (
            <Box key={`other-skel-${idx}`} sx={{ minWidth: 0 }}>
              <Skeleton width="75%" height={20} />
              <Skeleton width="55%" height={16} sx={{ mt: "2px" }} />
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
          No other community members to show yet.
        </Typography>
      ) : (
        <>
          <Box sx={GRID_SX}>
            {members.map((member) => (
              <Box key={member.uid} sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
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
            ))}

            {loadingMore &&
              Array.from({ length: 5 }).map((_, idx) => (
                <Box key={`other-more-skel-${idx}`} sx={{ minWidth: 0 }}>
                  <Skeleton width="75%" height={20} />
                  <Skeleton width="55%" height={16} sx={{ mt: "2px" }} />
                </Box>
              ))}
          </Box>

          {hasMore && (
            <Box sx={{ mt: "36px" }}>
              <ShowMoreButton
                onClick={onLoadMore}
                label={loadingMore ? "Loading..." : "Show more"}
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}
