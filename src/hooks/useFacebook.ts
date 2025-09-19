import { useEffect, useState } from "react";

interface FacebookSDK {
  ui: (params: any, callback?: (response: any) => void) => void;
  login: (callback: (response: any) => void, options?: any) => void;
  logout: (callback?: (response: any) => void) => void;
  getLoginStatus: (callback: (response: any) => void) => void;
}

declare global {
  interface Window {
    FB: FacebookSDK;
    fbAsyncInit: () => void;
  }
}

export const useFacebook = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Kiểm tra nếu FB SDK đã được load
      if (window.FB) {
        setIsLoaded(true);
        return;
      }

      // Đợi FB SDK load xong
      const checkFB = () => {
        if (window.FB) {
          setIsLoaded(true);
        } else {
          setTimeout(checkFB, 100);
        }
      };

      checkFB();
    }
  }, []);

  const sharePost = (url: string, quote?: string) => {
    if (!window.FB) {
      console.error("Facebook SDK not loaded");
      return;
    }

    window.FB.ui(
      {
        method: "share",
        href: url,
        quote: "Your custom text content here",
      },
      (response: any) => {
        if (response && !response.error_message) {
          console.log("Post shared successfully:", response);
        } else {
          console.error("Error sharing post:", response?.error_message);
        }
      },
    );
  };

  const shareDialog = (params: { href: string; quote?: string; hashtag?: string }) => {
    if (!window.FB) {
      console.error("Facebook SDK not loaded");
      return;
    }

    window.FB.ui(
      {
        method: "feed",
        name: "Come Listen to this Song",
        link: "https://victory-moment-user.vercel.app",
        picture: "https://cdn-media.sforum.vn/storage/app/media/1image/fIfa-club-world-cup-2025-thumbnail.jpg",
        caption: "mywebsite.com",
        description: "test",
        message: "mess test",
        ...params,
      },
      (response: any) => {
        console.log("Share response:", response);
      },
    );
  };

  return {
    isLoaded,
    sharePost,
    shareDialog,
    FB: window?.FB,
  };
};
