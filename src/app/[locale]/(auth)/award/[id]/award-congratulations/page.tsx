"use client";

import { NxEditor } from "@/components/common/NxEditor";
import { Box, Button, Container, Typography } from "@mui/material";
import { useRef, useState } from "react";

export default function CongratulationsPage() {
  const editorRef = useRef<any>(null);
  const [content, setContent] = useState("");

  const initialValue = `I feel incredibly honored and grateful to receive this award. 
  This achievement is not only a recognition of my efforts but also the support and 
  encouragement from everyone around me. This moment will always be a special milestone in my journey.`;

  const handlePreview = () => {
    if (editorRef.current) {
      alert(editorRef.current.getContent());
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f9fafc",
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center" }}>
        {/* Trophy */}
        <Box sx={{ mb: 3 }}>
          <img src="/trophy.png" alt="trophy" style={{ width: 120, height: 120, objectFit: "contain" }} />
        </Box>

        {/* Title */}
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Congratulations
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
          Let’s share this amazing moment!
        </Typography>

        <NxEditor
          value={content}
          onChange={(val) => {
            /// todo
          }}
        />

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            mt: 4,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<img src="/ai-icon.png" alt="ai" style={{ width: 20, height: 20 }} />}
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 3,
              fontWeight: 500,
            }}
          >
            Rewrite with AI
          </Button>

          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              fontWeight: 600,
            }}
            onClick={handlePreview}
          >
            Preview
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
