import { Box, Paper, Typography } from "@mui/material";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

interface NxEditorProps {
  initialContent?: string;
  onChange?: (content: string) => void;
  isPreview?: boolean;
  isCustomerBg?: boolean;
  sx?: object;
  isAward?: boolean;
  onOpenUpload?: () => void;
}

const NxEditor: React.FC<NxEditorProps> = ({
  initialContent = "",
  onChange,
  isPreview = false,
  isCustomerBg = false,
  sx = {},
  isAward = false,
  onOpenUpload,
}) => {
  const quillRef = useRef<Quill | null>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [content, setContent] = useState(initialContent);
  const t = useTranslations("AwardCongratulationsPage");

  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file || !quillRef.current) {
        alert("Không thể chọn file. Vui lòng thử lại.");
        return;
      }

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        alert("Vui lòng chọn file PDF hoặc DOC/DOCX.");
        event.target.value = "";
        return;
      }

      try {
        const formData = new FormData();
        formData.append("file", file);
        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (!response.ok) throw new Error("Upload failed");
        const data = await response.json();
        const fileUrl = data.url;

        const range = quillRef.current.getSelection(true) || {
          index: quillRef.current.getLength(),
          length: 0,
        };

        // Insert file link
        quillRef.current.insertText(range.index, `📎 ${file.name}`, "link", fileUrl, "user");

        const newContent = quillRef.current.root.innerHTML;
        setContent(newContent);
        onChange?.(newContent);
      } catch (error) {
        console.error("Upload failed:", error);
        alert("Không thể upload file. Vui lòng thử lại.");
      } finally {
        event.target.value = "";
      }
    },
    [onChange],
  );
  useEffect(() => {
    if (quillRef.current) {
      quillRef.current.off("text-change");
      quillRef.current = null;
    }

    if (!editorRef.current) return;
    editorRef.current.innerHTML = "";

    const quill = new Quill(editorRef.current, {
      theme: "snow",
      modules: {
        toolbar: {
          container: [
            // [{ header: [1, 2, 3, false] }],
            [
              "image",
              "bold",
              "italic",
              "underline",
              { list: "bullet" },
              { list: "ordered" },
              "link",
              "code-block",
              "file",
              "clean",
            ],
          ],
          handlers: {
            file: () => {
              fileInputRef.current?.click();
            },
            image: () => {
              if (typeof onOpenUpload === "function") {
                onOpenUpload();
                return;
              }
            },
          },
        },
      },
      placeholder: t("share_your_feelings"),
    });

    quillRef.current = quill;

    if (initialContent) {
      quill.clipboard.dangerouslyPasteHTML(initialContent);
      setContent(initialContent);
      onChange?.(initialContent);
    }

    const handleTextChange = (_delta: unknown, _oldDelta: unknown, source: string) => {
      if (source === "user") {
        const editorEl = quill.root;
        if (editorEl.innerText.trim().length > 0) {
          editorEl.classList.remove("ql-blank");
        } else {
          editorEl.classList.add("ql-blank");
        }

        const newContent = quill.root.innerHTML;
        setContent(newContent);
        onChange?.(newContent);
      }
    };
    quill.on("text-change", handleTextChange);

    const toolbar: any = quill.getModule("toolbar");
    const fileButton = toolbar.container.querySelector(".ql-file");
    if (fileButton) {
      fileButton.innerHTML = "<span>📎</span>";
    }

    return () => {
      if (quillRef.current) {
        quillRef.current.off("text-change", handleTextChange);
        quillRef.current = null;
      }
    };
  }, []);
  useEffect(() => {
    if (quillRef.current && initialContent) {
      const currentContent = quillRef.current.root.innerHTML;
      if (currentContent !== initialContent) {
        quillRef.current.clipboard.dangerouslyPasteHTML(initialContent);
        setContent(initialContent);
      }
    }
  }, [initialContent]);

  return (
    <Box
      sx={{
        maxWidth: 800,
        mx: "auto",
        ...(isCustomerBg && { backgroundColor: "transparent" }),
        ...sx,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 2,
          ...(isCustomerBg && { backgroundColor: "transparent", boxShadow: "none", p: 0 }),
          "& .quill > .ql-toolbar:first-child": {
            display: "none !important",
          },
          ...(isAward && {
            "& .ql-toolbar.ql-snow": {
              borderTop: "none !important",
              borderLeft: "none !important",
              borderRight: "none !important",
              borderColor: "#F4F5F6 !important",
            },
            "& .ql-container.ql-snow": {
              borderBottom: "none !important",
              borderLeft: "none !important",
              borderRight: "none !important",
              borderColor: "#F4F5F6 !important",
              maxHeight: "184px",
              overflowY: "auto",
              overflowX: "hidden",
            },
            "& .ql-container": {
              fontSize: "14px !important",
              fontWeight: 400,
            },
            "& .ql-editor.ql-blank:before": {
              fontSize: "14px !important",
              fontWeight: "400 !important",
              color: "#878FA3 !important",
              fontFamily: "Inter !important",
              fontStyle: "normal !important",
            },
          }),
        }}
      >
        <Box
          ref={editorRef}
          sx={{
            minHeight: 200,
            border: 1,
            borderColor: "grey.300",
            borderRadius: 1,
            ...(isCustomerBg && { backgroundColor: "transparent", borderColor: "transparent !important" }),
          }}
        />
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          ref={fileInputRef}
          style={{ display: "none", ...(isAward && { borderTop: "1px solid #E0E2E5" }) }}
          onChange={handleFileUpload}
        />
      </Paper>

      {isPreview && (
        <Paper elevation={1} sx={{ p: 2, mt: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Preview
          </Typography>
          <Box
            sx={{
              border: 1,
              borderColor: "grey.200",
              borderRadius: 1,
              p: 2,
              minHeight: 100,
            }}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </Paper>
      )}
    </Box>
  );
};

export default NxEditor;
