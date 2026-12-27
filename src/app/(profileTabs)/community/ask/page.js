"use client";

import { useMediaQuery } from "@mui/material";
import AskQuestionScreen from "@/components/communityScreen/askQuestionScreen";
import DesktopAskQuestion from "@/components/communityScreen/askQuestionScreen/DesktopAskQuestion";

export default function AskQuestionPage() {
  const isMobile = useMediaQuery("(max-width:480px)");

  return isMobile ? <AskQuestionScreen /> : <DesktopAskQuestion />;
}
