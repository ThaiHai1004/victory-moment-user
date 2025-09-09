import React from "react";
import { SvgIcon, SvgIconProps } from "@mui/material";

const GalleryRoundIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z"
          stroke="#777E90"
          strokeWidth="1.5"
        />
        <circle cx="16" cy="8" r="2" stroke="#777E90" strokeWidth="1.5" />
        <path
          d="M2 10.1527L2.98073 10.0119C9.95896 9.00989 15.9238 15.0302 14.8571 21.9989"
          stroke="#777E90"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M22.0005 13.384L21.0271 13.2492C18.1834 12.8555 15.6103 14.2712 14.2852 16.4995"
          stroke="#777E90"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </SvgIcon>
  );
};

export default GalleryRoundIcon;
