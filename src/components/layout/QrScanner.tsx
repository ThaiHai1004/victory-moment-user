"use client";

import { BrowserQRCodeReader } from "@zxing/browser";
import { useEffect, useRef, useState } from "react";

export default function QrScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [result, setResult] = useState<string>("");
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const streamRef = useRef<MediaStream | null>(null);
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    const startScanning = async () => {
      try {
        setIsScanning(true);
        setError("");

        const codeReader = new BrowserQRCodeReader();

        if (videoRef.current && mounted) {
          // Sử dụng decodeFromVideoDevice và lưu controls để cleanup
          controlsRef.current = await codeReader.decodeFromVideoDevice(
            undefined, // auto chọn camera
            videoRef.current,
            (result, error) => {
              if (!mounted) return;

              if (result) {
                setResult(result.getText());
              }

              if (error && error.name !== "NotFoundException") {
                console.error("QR Scanner Error:", error);
              }
            },
          );
        }
      } catch (err) {
        if (!mounted) return;

        console.error("Lỗi khởi tạo camera:", err);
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
    setError("");
  };

  const stopScanning = () => {
    // Dừng video stream
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }

    setIsScanning(false);
  };

  return (
    <div style={{ padding: 16, maxWidth: 600, margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: 16 }}>QR Code Scanner</h2>

      <div style={{ position: "relative" }}>
        <video
          ref={videoRef}
          style={{
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: 8,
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
            Đang khởi tạo camera...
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
          <p style={{ margin: 0, color: "green", fontWeight: "bold" }}>QR Code đã quét:</p>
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
            Quét lại
          </button>
        )}

        {isScanning && (
          <button
            onClick={stopScanning}
            style={{
              padding: "8px 16px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Dừng quét
          </button>
        )}
      </div>
    </div>
  );
}
