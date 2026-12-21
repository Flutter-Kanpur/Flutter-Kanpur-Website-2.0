"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import FooterComponent from "@/components/FooterComponent";
import MembersPage from "@/components/Community/MembersPage";
import ScreenUtilScaler from "@/components/layouts/ScreenUtilScaler";
import { t } from "@/components/browseProjectsComponents/tokens";
import { ULTRA_WIDE_MIN } from "@/theme/breakpoints";

const DESIGN_WIDTH = t.layout.maxWidth + 2 * 32;

export default function CommunityMembersRoutePage() {
  return (
    <ScreenUtilScaler
      designWidth={DESIGN_WIDTH}
      desktopMin={ULTRA_WIDE_MIN}
      allowUpscale
    >
      <MembersPage />
      <Box
        sx={{
          maxWidth: t.layout.maxWidth,
          mx: "auto",
          px: t.spacing.xxl,
          "@media (max-width: 600px)": {
            px: "20px",
          },
        }}
      >
        <Divider sx={{ mb: t.spacing.xxxl, borderColor: t.border.subtle }} />
        <FooterComponent />
      </Box>
    </ScreenUtilScaler>
  );
}
