"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ShowcaseCTA } from "@/components/browseProjectsComponents";
import { t, figma, fontFamily } from "@/components/browseProjectsComponents/tokens";
import { useCommunityMembers } from "@/hooks/useCommunityMembers";
import MembersHero from "./MembersHero";
import TeamGrid from "./TeamGrid";
import OtherMembersGrid from "./OtherMembersGrid";

const CONTAINER_PADDING_SX = {
  px: t.spacing.xxl,
  "@media (max-width: 600px)": {
    px: "20px",
  },
};

export default function MembersPage() {
  const {
    team,
    others,
    loading,
    loadingMore,
    error,
    hasMore,
    loadMore,
    refetch,
  } = useCommunityMembers();

  return (
    <Box sx={{ width: "100%", bgcolor: t.surface.page }}>
      {/* Top gradient band pulling underneath the fixed navbar */}
      <Box
        sx={{
          background: figma.topGradient,
          mt: figma.navbarOffset,
          pt: figma.navbarClearance,
          pb: "48px",
          ...CONTAINER_PADDING_SX,
        }}
      >
        <Box sx={{ maxWidth: t.layout.maxWidth, mx: "auto" }}>
          <MembersHero />
        </Box>
      </Box>

      {/* Main content */}
      <Box
        sx={{
          maxWidth: t.layout.maxWidth,
          mx: "auto",
          pb: t.spacing.huge,
          ...CONTAINER_PADDING_SX,
        }}
      >
        {error && !loading ? (
          <Box
            sx={{
              py: "64px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "12px",
            }}
          >
            <Typography
              sx={{
                fontFamily,
                fontSize: "16px",
                fontWeight: 500,
                color: figma.ink,
              }}
            >
              {error.message || "Could not load community members."}
            </Typography>
            <Button
              variant="outlined"
              onClick={refetch}
              sx={{
                borderRadius: "100px",
                px: "24px",
                py: "8px",
                textTransform: "none",
                fontFamily,
                fontSize: "14px",
                fontWeight: 500,
                borderColor: figma.ink,
                color: figma.ink,
                "&:hover": {
                  borderColor: figma.inkHover,
                  bgcolor: t.colors.neutral[50],
                },
              }}
            >
              Retry
            </Button>
          </Box>
        ) : (
          <>
            <TeamGrid members={team} loading={loading} />
            <OtherMembersGrid
              members={others}
              loading={loading}
              loadingMore={loadingMore}
              hasMore={hasMore}
              onLoadMore={loadMore}
            />
          </>
        )}

        <Box sx={{ mt: "96px" }}>
          <ShowcaseCTA
            title="Want to Be Part of the Team?"
            description="We're always looking for passionate contributors, mentors, and organizers to help grow the Flutter Kanpur community."
            buttonLabel="Become a Contributor"
            buttonHref="/explore/open-calls"
          />
        </Box>
      </Box>
    </Box>
  );
}
