"use client";

import { useGetAwardDetailForCheckLazyQuery } from "@/features/award/hooks/model";
import { withLazyQuery } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { ROUTER_HOME } from "@/types/models/path";
import { BProgress } from "@bprogress/core";
import { ChevronLeft } from "@mui/icons-material";
import { Box, IconButton, Typography, useMediaQuery, useTheme } from "@mui/material";
import { BrowserQRCodeReader } from "@zxing/browser";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import AwardNotFoundDialog from "./AwardNotFoundDialog";

export default function QrScanner() {
  const t = useTranslations("ScanPage");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [result, setResult] = useState<string>("");
  const [parsedData, setParsedData] = useState<any>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const streamRef = useRef<MediaStream | null>(null);
  const controlsRef = useRef<any>(null);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [isShowNotFoundDialog, setIsShowNotFoundDialog] = useState<boolean>(false);

  const [getQuery] = useGetAwardDetailForCheckLazyQuery();
  const { getGraphQLErrorMessage } = useError();

  const parseQRData = (data: string) => {
    try {
      // 1. URL
      if (data.startsWith("http://") || data.startsWith("https://")) {
        const urlResult = {
          type: "URL",
          url: data,
          domain: new URL(data).hostname,
        };
        return urlResult;
      }

      // 2. Email
      if (data.startsWith("mailto:")) {
        const email = data.replace("mailto:", "");
        const emailResult = {
          type: "Email",
          email: email,
        };
        return emailResult;
      }

      // 3. Số điện thoại
      if (data.startsWith("tel:")) {
        const phoneResult = {
          type: "Phone",
          phone: data.replace("tel:", ""),
        };
        return phoneResult;
      }

      // 4. WiFi
      if (data.startsWith("WIFI:")) {
        const wifiData: any = { type: "WiFi" };
        const parts = data.split(";");
        parts.forEach((part) => {
          if (part.startsWith("S:")) wifiData.ssid = part.substring(2);
          if (part.startsWith("P:")) wifiData.password = part.substring(2);
          if (part.startsWith("T:")) wifiData.security = part.substring(2);
        });
        return wifiData;
      }

      // 5. Thông tin liên hệ (vCard)
      if (data.startsWith("BEGIN:VCARD")) {
        const contact: any = { type: "Contact" };
        const lines = data.split("\n");
        lines.forEach((line) => {
          if (line.startsWith("FN:")) contact.name = line.substring(3);
          if (line.startsWith("TEL:")) contact.phone = line.substring(4);
          if (line.startsWith("EMAIL:")) contact.email = line.substring(6);
          if (line.startsWith("ORG:")) contact.organization = line.substring(4);
        });
        return contact;
      }

      // 6. JSON data
      if (data.startsWith("{") && data.endsWith("}")) {
        const jsonData = JSON.parse(data);
        const jsonResult = {
          type: "JSON",
          data: jsonData,
        };
        return jsonResult;
      }

      // 7. Tọa độ GPS
      if (data.startsWith("geo:")) {
        const coords = data.replace("geo:", "").split(",");
        const locationResult = {
          type: "Location",
          latitude: parseFloat(coords[0]),
          longitude: parseFloat(coords[1]),
        };
        return locationResult;
      }

      // 8. SMS
      if (data.startsWith("sms:")) {
        const parts = data.split(":");
        const smsResult = {
          type: "SMS",
          phone: parts[1],
          message: parts[2] || "",
        };
        return smsResult;
      }

      // 9. Text thuần túy
      const textResult = {
        type: "Text",
        content: data,
      };

      return textResult;
    } catch (error) {
      console.error("Parse error:", error);
      const errorResult = {
        type: "Text",
        content: data,
        parseError: true,
      };
      return errorResult;
    }
  };

  useEffect(() => {
    let mounted = true;

    const startScanning = async () => {
      try {
        setIsScanning(true);
        setError("");

        const codeReader = new BrowserQRCodeReader();

        if (videoRef.current && mounted) {
          controlsRef.current = await codeReader.decodeFromVideoDevice(
            undefined, // auto chọn camera
            videoRef.current,
            (result, error) => {
              if (!mounted) return;

              if (result) {
                const qrText = result.getText();
                setResult(qrText);
                setParsedData(parseQRData(qrText));
                const parts = qrText.split("/");

                const id = parts[parts.length - 1];

                void withLazyQuery(getQuery)({
                  variables: {
                    id: id || "",
                  },
                })
                  .then((result) => {
                    if (!Boolean(result.awards_by_pk)) {
                      setIsShowNotFoundDialog(true);

                      return;
                    }
                    BProgress.start();
                    router.push(`/award/${id}`);
                    // if (result.awards_by_pk?.claimStatusId === ClaimStatus.Unclaimed) {
                    //   router.push(`/award/${id}`);

                    //   return;
                    // }
                    // router.push(`/corner/${id}`);

                    // return;
                  })
                  .catch((err) => {
                    // toast.error(getGraphQLErrorMessage(err));
                    setIsShowNotFoundDialog(true);
                  });
              }

              if (error && error.name !== "NotFoundException") {
                console.error("QR Scanner Error:", error);
              }
            },
          );
        }
      } catch (err) {
        if (!mounted) return;

        setError("Không thể truy cập camera. Vui lòng cho phép quyền truy cập camera.");
        setIsScanning(false);
      }
    };

    startScanning();

    return () => {
      mounted = false;

      // Cleanup video stream
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }

      setIsScanning(false);
    };
  }, []);

  const resetScanner = () => {
    setResult("");
    setParsedData(null);
    setError("");
  };

  const stopScanning = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }

    setIsScanning(false);
  };

  return (
    <Box sx={{ marginLeft: { xs: 0, md: "240px" }, padding: { xs: 2 } }}>
      <div style={{ maxWidth: "586px", margin: "0 auto" }}>
        <Box sx={{ display: "flex", position: "relative" }}>
          {isMobile ? (
            <IconButton
              sx={{ position: "absolute", top: "10%" }}
              onClick={() => {
                router.push(ROUTER_HOME);
              }}
            >
              <ChevronLeft sx={{ fontSize: "30px" }} />
            </IconButton>
          ) : (
            <></>
          )}
          <Typography
            sx={{
              ...(isMobile
                ? {
                    width: "100%",
                  }
                : {}),
              textAlign: isMobile ? "center" : "start",
              my: isMobile ? 1 : 3,
              fontWeight: 700,
              fontSize: isMobile ? 20 : 40,
              lineHeight: "44px",
            }}
          >
            {t("title")}
          </Typography>
        </Box>

        <div style={{ position: "relative" }}>
          <video
            ref={videoRef}
            style={{
              width: "100%",
              border: "1px solid #E0E2E5",
              borderRadius: window.innerWidth < 600 ? 30 : 10,
              display: isScanning ? "block" : "none",
            }}
          />

          {!isScanning && !error && (
            <div
              style={{
                padding: 20,
                textAlign: "center",
                border: "1px solid #ccc",
                borderRadius: 8,
                backgroundColor: "#f5f5f5",
              }}
            >
              {t("process_camera")}
            </div>
          )}
        </div>

        {error && (
          <div
            style={{
              marginTop: 12,
              padding: 12,
              backgroundColor: "#fee",
              border: "1px solid #fcc",
              borderRadius: 4,
              color: "#c33",
            }}
          >
            {error}
          </div>
        )}

        {result && (
          <div
            style={{
              marginTop: 12,
              padding: 12,
              backgroundColor: "#efe",
              border: "1px solid #cfc",
              borderRadius: 4,
            }}
          >
            <p style={{ margin: 0, color: "green", fontWeight: "bold" }}>{t("QR_scanned")}:</p>
            <p
              style={{
                margin: "8px 0 0 0",
                wordBreak: "break-all",
                backgroundColor: "white",
                padding: 8,
                borderRadius: 4,
                border: "1px solid #ddd",
              }}
            >
              {result}
            </p>
          </div>
        )}

        <div style={{ marginTop: 16, display: "flex", gap: 8, justifyContent: "center" }}>
          {result && (
            <button
              onClick={resetScanner}
              style={{
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              {t("rescan")}
            </button>
          )}

          {isScanning && (
            <Typography sx={{ fontSize: "14px", lineHeight: "24px", fontWeight: 400, color: "#141718" }}>
              {t("scan_qr")}
            </Typography>
          )}
        </div>
      </div>

      <AwardNotFoundDialog
        open={isShowNotFoundDialog}
        onClose={() => {
          setIsShowNotFoundDialog(false);
        }}
      />
    </Box>
  );
}
