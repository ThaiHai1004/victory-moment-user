"use client";

import LogoVM from "@/components/icon/LogoVM";
import { COLOR_PRIMARY } from "@/utils/theme";
import { Box, Button, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function NotFoundPage() {
  const params = useParams();
  const locale = params?.locale || "vi";
  const t = useTranslations("common.page_not_found");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        padding: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            textAlign: "center",
            backgroundColor: "white",
            borderRadius: { xs: "20px", md: "24px" },
            padding: { xs: "32px 24px", md: "48px" },
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
          }}
        >
          <Box
            sx={{
              mb: { xs: 3, md: 4 },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: { xs: 60, md: 80 },
                height: { xs: 60, md: 80 },
                marginLeft: "-25px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LogoVM width={80} height={80} style={{ width: "100%", height: "100%" }} />
            </Box>
            <Typography
              sx={{
                fontSize: { xs: "18px", md: "22px" },
                fontWeight: 700,
                color: "#BB2649",
                letterSpacing: "0.5px",
              }}
            >
              Victory Moment
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: 100, md: 160 },
              height: { xs: 100, md: 160 },
              margin: { xs: "0 auto 24px", md: "0 auto 32px" },
              background: `linear-gradient(135deg, ${COLOR_PRIMARY}15 0%, ${COLOR_PRIMARY}30 100%)`,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              animation: "float 3s ease-in-out infinite",
              "@keyframes float": {
                "0%, 100%": {
                  transform: "translateY(0px)",
                },
                "50%": {
                  transform: "translateY(-20px)",
                },
              },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "40px", md: "64px" },
                fontWeight: 800,
                color: COLOR_PRIMARY,
                lineHeight: 1,
              }}
            >
              404
            </Typography>
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1a1a1a",
              mb: { xs: 1.5, md: 2 },
              fontSize: { xs: "22px", md: "32px" },
            }}
          >
            {t("title")}
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              color: "#666",
              fontSize: { xs: "14px", md: "16px" },
              mb: 0.5,
              lineHeight: 1.6,
              px: { xs: 1, md: 0 },
            }}
          >
            {t("description")}
          </Typography>

          <Typography
            sx={{
              color: "#999",
              fontSize: { xs: "13px", md: "15px" },
              mb: { xs: 3, md: 4 },
              lineHeight: 1.6,
              px: { xs: 1, md: 0 },
            }}
          >
            {t("suggestion")}
          </Typography>

          <Button
            component={Link}
            href={`/${locale}`}
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              padding: { xs: "10px 28px", md: "12px 40px" },
              fontSize: { xs: "15px", md: "16px" },
              fontWeight: 600,
              borderRadius: "12px",
              backgroundColor: COLOR_PRIMARY,
              boxShadow: `0 8px 20px ${COLOR_PRIMARY}40`,
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: COLOR_PRIMARY,
                transform: "translateY(-2px)",
                boxShadow: `0 12px 28px ${COLOR_PRIMARY}50`,
              },
            }}
          >
            {t("backHome")}
          </Button>

          <Box
            sx={{
              mt: { xs: 3, md: 4 },
              display: "flex",
              justifyContent: "center",
              gap: 1,
            }}
          >
            {[1, 2, 3].map((i) => (
              <Box
                key={i}
                sx={{
                  width: { xs: 6, md: 8 },
                  height: { xs: 6, md: 8 },
                  borderRadius: "50%",
                  backgroundColor: COLOR_PRIMARY,
                  opacity: 0.3,
                  animation: `pulse ${i}s ease-in-out infinite`,
                  "@keyframes pulse": {
                    "0%, 100%": {
                      opacity: 0.3,
                      transform: "scale(1)",
                    },
                    "50%": {
                      opacity: 0.8,
                      transform: "scale(1.2)",
                    },
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
