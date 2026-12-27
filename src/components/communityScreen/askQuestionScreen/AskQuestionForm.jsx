"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import FormInput from "@/components/FormComponents/FormInput";
import FormTextarea from "@/components/FormComponents/FormTextarea";
import FormSelect from "@/components/FormComponents/FormSelect";
import ChipList from "@/components/FormComponents/ChipList";
import FileDropzone from "@/components/FormComponents/FileDropzone";
import PrimaryButton from "@/components/buttons/PrimaryButton/PrimaryButton";
import { t, fontFamily } from "@/components/forumDiscussionsComponents/tokens";
import { askQuestionCategories } from "@/data/communityScreenData";

const HelperText = ({ children, sx }) => (
  <Typography
    sx={{
      fontFamily,
      fontSize: "12px",
      lineHeight: "16px",
      fontWeight: 400,
      color: "#6D6D6D",
      mt: "6px",
      ...sx,
    }}
  >
    {children}
  </Typography>
);

const AskQuestionForm = ({
  title,
  onTitleChange,
  details,
  onDetailsChange,
  categories,
  onCategorySelect,
  onCategoryDelete,
  tags,
  tagInput,
  onTagInputChange,
  onTagKeyDown,
  onTagBlur,
  onTagDelete,
  maxTags,
  file,
  onFileChange,
  onSaveDraft,
  onSubmit,
}) => (
  <Box
    component="form"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
    sx={{
      display: "flex",
      flexDirection: "column",
      gap: "24px",
      mt: "24px",
    }}
  >
    <Box>
      <FormInput
        label="Question title"
        id="ask-desktop-title"
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="How to manage state efficiently in Flutter without overcomplicating the app?"
        inputSx={{ fontFamily }}
      />
      <HelperText>
        Be specific and imagine you&apos;re asking another developer in person.
      </HelperText>
    </Box>

    <Box>
      <FormTextarea
        label="Details"
        id="ask-desktop-details"
        value={details}
        onChange={(event) => onDetailsChange(event.target.value)}
        height="172px"
        placeholder="Add more context, code snippets, or what you've tried so far."
        textareaSx={{ fontFamily }}
      />
      <HelperText>
        Markdown supported &middot; Use{" "}
        <Box
          component="code"
          sx={{
            fontFamily: "monospace",
            fontSize: "11px",
            color: t.text.onLight,
          }}
        >
          ```
        </Box>{" "}
        to format code blocks
      </HelperText>
    </Box>

    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
        gap: { xs: "20px", sm: "24px" },
        alignItems: "start",
      }}
    >
      <Box>
        <FormSelect
          label="Choose a category"
          id="ask-desktop-category"
          value=""
          selectedValues={categories}
          options={askQuestionCategories}
          onChange={onCategorySelect}
          openDirection="down"
        />
        <HelperText sx={{ mb: "6px" }}>
          Pick the category that best fits your topic.
        </HelperText>
        <ChipList items={categories} onDelete={onCategoryDelete} />
      </Box>

      <Box>
        <FormInput
          label="Tags"
          id="ask-desktop-tags"
          value={tagInput}
          placeholder="add tags"
          onChange={(event) => onTagInputChange(event.target.value)}
          onKeyDown={onTagKeyDown}
          onBlur={onTagBlur}
          inputSx={{ fontFamily }}
        />
        <HelperText sx={{ mb: "6px" }}>
          Add up to {maxTags} tags to describe your question.
        </HelperText>
        <ChipList items={tags} onDelete={onTagDelete} />
      </Box>
    </Box>

    <FileDropzone file={file} onFile={onFileChange} />

    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "space-between",
        gap: "16px",
        pt: "8px",
      }}
    >
      <Typography
        sx={{
          fontFamily,
          fontSize: "12.5px",
          lineHeight: "18px",
          color: t.text.body,
        }}
      >
        By posting, you agree to our{" "}
        <Box
          component={Link}
          href="/communityGuidelines"
          sx={{
            color: t.text.link,
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Community Guidelines
        </Box>
        .
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "12px",
          flexShrink: 0,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          onClick={onSaveDraft}
          sx={{
            height: "46px",
            px: "24px",
            borderRadius: "100px",
            border: `1px solid ${t.border.subtle}`,
            bgcolor: "#FFFFFF",
            color: "#111111",
            fontFamily,
            fontSize: "14px",
            fontWeight: 500,
            textTransform: "none",
            whiteSpace: "nowrap",
            boxShadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
            "&:hover": {
              bgcolor: t.surface.hover,
              borderColor: t.border.strong,
            },
          }}
        >
          Save as draft
        </Button>

        <PrimaryButton
          type="submit"
          fullWidth={false}
          sx={{
            width: "auto",
            minWidth: "140px",
            maxWidth: "none",
            height: "46px",
            px: "26px !important",
            fontFamily,
            fontSize: "14px",
            fontWeight: "500 !important",
            whiteSpace: "nowrap",
          }}
        >
          Post question
        </PrimaryButton>
      </Box>
    </Box>
  </Box>
);

export default AskQuestionForm;
