"use client";

import { BrowserQRCodeReader } from "@zxing/browser";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function QrScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [result, setResult] = useState<string>("");
  const [parsedData, setParsedData] = useState<any>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const streamRef = useRef<MediaStream | null>(null);
  const controlsRef = useRef<any>(null);
  const router = useRouter();

  // Hàm phân tích QR code
  const parseQRData = (data: string) => {
    console.log("=== PARSING QR DATA ===");
    console.log("Raw data:", data);
    console.log("Data length:", data.length);
    console.log("Data type:", typeof data);

    try {
      // Kiểm tra các định dạng phổ biến

      // 1. URL
      if (data.startsWith("http://") || data.startsWith("https://")) {
        const urlResult = {
          type: "URL",
          url: data,
          domain: new URL(data).hostname,
        };
        console.log("Detected URL:", urlResult);
        console.log("=======================");
        return urlResult;
      }

      // 2. Email
      if (data.startsWith("mailto:")) {
        const email = data.replace("mailto:", "");
        const emailResult = {
          type: "Email",
          email: email,
        };
        console.log("Detected Email:", emailResult);
        console.log("=======================");
        return emailResult;
      }

      // 3. Số điện thoại
      if (data.startsWith("tel:")) {
        const phoneResult = {
          type: "Phone",
          phone: data.replace("tel:", ""),
        };
        console.log("Detected Phone:", phoneResult);
        console.log("=======================");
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
        console.log("Detected WiFi:", wifiData);
        console.log("=======================");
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
        console.log("Detected Contact:", contact);
        console.log("=======================");
        return contact;
      }

      // 6. JSON data
      if (data.startsWith("{") && data.endsWith("}")) {
        const jsonData = JSON.parse(data);
        const jsonResult = {
          type: "JSON",
          data: jsonData,
        };
        console.log("Detected JSON:", jsonResult);
        console.log("=======================");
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
        console.log("Detected Location:", locationResult);
        console.log("=======================");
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
        console.log("Detected SMS:", smsResult);
        console.log("=======================");
        return smsResult;
      }

      // 9. Text thuần túy
      const textResult = {
        type: "Text",
        content: data,
      };

      console.log("Parsed result:", textResult);
      console.log("=======================");
      router.push(`/award/${textResult}`);
      return textResult;
    } catch (error) {
      console.error("Parse error:", error);
      const errorResult = {
        type: "Text",
        content: data,
        parseError: true,
      };
      console.log("Error result:", errorResult);
      console.log("=======================");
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
          // Sử dụng decodeFromVideoDevice và lưu controls để cleanup
          controlsRef.current = await codeReader.decodeFromVideoDevice(
            undefined, // auto chọn camera
            videoRef.current,
            (result, error) => {
              if (!mounted) return;

              if (result) {
                const qrText = result.getText();

                // Log chi tiết result object
                console.log("=== QR SCAN RESULT ===");
                console.log("Full result object:", result);
                console.log("Result text:", qrText);
                console.log("Result format:", result.getBarcodeFormat());
                console.log("Result points:", result.getResultPoints());
                console.log("Result metadata:", result.getResultMetadata());
                console.log("Timestamp:", new Date().toISOString());
                console.log("========================");

                setResult(qrText);
                setParsedData(parseQRData(qrText));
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
    setParsedData(null);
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
