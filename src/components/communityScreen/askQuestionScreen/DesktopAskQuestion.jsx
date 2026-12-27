"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import MobileTopBar from "@/components/profile/MobileTopBar";
import { t, assets, fontFamily } from "@/components/forumDiscussionsComponents/tokens";
import { discussionQuestions } from "@/data/communityScreenData";
import AskQuestionHeader from "./AskQuestionHeader";
import AskQuestionForm from "./AskQuestionForm";
import AskQuestionSidebar from "./AskQuestionSidebar";

const MAX_TAGS = 5;
const DRAFT_STORAGE_KEY = "fk_ask_question_draft";
const INITIAL_CATEGORIES = ["Community Help"];
const INITIAL_TAGS = ["#dolor"];

const normalizeTag = (raw) => {
  const clean = raw
    .trim()
    .replace(/^#+/, "")
    .replace(/\s+/g, "");

  return clean ? `#${clean}` : "";
};

const saveDraftToStorage = (payload) => {
  try {
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        title: payload.title,
        details: payload.details,
        categories: payload.categories,
        tags: payload.tags,
        fileName: payload.file?.name || null,
      }),
    );
  } catch {
    // Ignore storage errors (private mode / quota exceeded).
  }
};

const DesktopAskQuestion = ({ onPost, onSaveDraft }) => {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [tags, setTags] = useState(INITIAL_TAGS);
  const [tagInput, setTagInput] = useState("");
  const [file, setFile] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const similarDiscussions = discussionQuestions.slice(0, 2);

  const showToast = (message, severity = "success") => {
    setToast({ open: true, severity, message });
  };

  const addUnique = (setter, value) => {
    setter((previous) =>
      previous.includes(value) ? previous : [...previous, value],
    );
  };

  const removeItem = (setter, target) => {
    setter((previous) => previous.filter((item) => item !== target));
  };

  const addTag = () => {
    const tag = normalizeTag(tagInput);
    if (!tag) return;

    if (tags.length >= MAX_TAGS) {
      showToast(`You can add up to ${MAX_TAGS} tags.`, "warning");
      return;
    }

    addUnique(setTags, tag);
    setTagInput("");
  };

  const handleTagKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addTag();
    }
  };

  const buildPayload = () => ({
    title: title.trim(),
    details: details.trim(),
    categories,
    tags,
    file,
  });

  const handleSaveDraft = () => {
    const payload = buildPayload();
    saveDraftToStorage(payload);
    onSaveDraft?.(payload);
    showToast("Draft saved locally.");
  };

  const handlePost = async () => {
    const payload = buildPayload();

    if (!payload.title) {
      showToast("Please enter a question title before posting.", "warning");
      return;
    }

    if (onPost) {
      try {
        await onPost(payload);
      } catch {
        showToast("Could not post your question. Please try again.", "error");
        return;
      }
    }

    showToast("Your question has been posted.");
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: t.surface.page,
        fontFamily,
        px: { xs: 2, sm: 3, md: 4, lg: 5 },
        pt: { xs: 2, md: 4 },
        pb: { xs: 12, md: 6 },
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          maxWidth: `${t.layout.contentMax}px`,
          mx: "auto",
          width: "100%",
        }}
      >
        <MobileTopBar />

        <Button
          onClick={() => router.back()}
          disableElevation
          disableRipple
          sx={{
            height: `${t.size.backHeight}px`,
            minWidth: 0,
            px: "14px",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            borderRadius: t.radius.sm,
            border: `1px solid ${t.border.subtle}`,
            background: t.gradient.button,
            color: t.text.onLight,
            textTransform: "none",
            fontFamily,
            fontSize: t.typography.label2.fontSize,
            fontWeight: t.typography.label2.fontWeight,
            "&:hover": {
              background: t.gradient.buttonHover,
              borderColor: t.border.strong,
            },
          }}
        >
          <Image src={assets.backArrow} alt="" width={16} height={16} />
          Back
        </Button>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            alignItems: "flex-start",
            gap: { xs: "28px", lg: "32px", xl: "40px" },
            mt: { xs: "20px", md: "26px" },
          }}
        >
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              width: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <AskQuestionHeader />
            <AskQuestionForm
              title={title}
              onTitleChange={setTitle}
              details={details}
              onDetailsChange={setDetails}
              categories={categories}
              onCategorySelect={(value) => addUnique(setCategories, value)}
              onCategoryDelete={(category) =>
                removeItem(setCategories, category)
              }
              tags={tags}
              tagInput={tagInput}
              onTagInputChange={setTagInput}
              onTagKeyDown={handleTagKeyDown}
              onTagBlur={addTag}
              onTagDelete={(tag) => removeItem(setTags, tag)}
              maxTags={MAX_TAGS}
              file={file}
              onFileChange={setFile}
              onSaveDraft={handleSaveDraft}
              onSubmit={handlePost}
            />
          </Box>

          <AskQuestionSidebar discussions={similarDiscussions} />
        </Box>
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ fontFamily, borderRadius: "10px" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DesktopAskQuestion;
