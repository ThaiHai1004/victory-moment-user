"use client";

import React from "react";

type Props = {
  url: string; // link web có meta og:*
  className?: string;
};

export default function LinkedInShareButton({ url, className }: Props) {
  const handleShare = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  return (
    <button onClick={handleShare} className={className}>
      Share on LinkedIn
    </button>
  );
}
