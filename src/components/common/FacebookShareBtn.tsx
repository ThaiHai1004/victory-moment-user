"use client";

import React from "react";

type Props = {
  href: string;
  children?: React.ReactNode;
  className?: string;
};

export default function FacebookShareButton({ href, children = "Share on Facebook", className }: Props) {
  const handleClick = () => {
    const params = new URLSearchParams({
      app_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID!,
      display: "popup",
      href,
    });

    const shareUrl = `https://www.facebook.com/dialog/share?${params.toString()}`;

    window.open(shareUrl, "fbShareDialog", "width=600,height=400,scrollbars=yes,resizable=yes");
  };

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

// "use client";
// import { useFacebook } from "@/hooks/useFacebook";
// import React from "react";

// interface FacebookShareProps {
//   url: string;
//   quote?: string;
//   hashtag?: string;
//   className?: string;
// }

// const FacebookShare: React.FC<FacebookShareProps> = ({ url, quote, hashtag, className = "" }) => {
//   const { isLoaded, shareDialog, sharePost } = useFacebook();

//   const handleShare = () => {
//     if (!isLoaded) {
//       console.error("Facebook SDK not loaded yet");
//       return;
//     }
//     // sharePost(url);

//     shareDialog({
//       href: url,
//       quote,
//       hashtag,
//     });
//   };

//   return (
//     <button
//       onClick={handleShare}
//       disabled={!isLoaded}
//       className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${className}`}
//     >
//       {!isLoaded ? "Loading..." : "Share on Facebook"}
//     </button>
//   );
// };

// export default FacebookShare;
