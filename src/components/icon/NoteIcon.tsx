"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";
import AvatarGuest from "./AvatarGuest";

interface NoteIconProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function NoteIcon({ active = false, width = 20, height = 20, sx, ...props }: NoteIconProps) {
  return (
    <SvgIcon
      sx={{
        width: width,
        height: height,
        ...sx,
      }}
      {...props}
    >
      {active ? (
        <></>
      ) : (
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="28" cy="28" r="27" fill="#E2F6FF" stroke="#22AFFA" strokeWidth="2" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M30 16C30 14.8954 29.1046 14 28 14C26.8954 14 26 14.8954 26 16C26 17.1046 26.8954 18.0002 28 18.0002C29.1046 18.0002 30 17.1046 30 16ZM30 24C30 22.8954 29.1046 22 28 22C26.8954 22 26 22.8954 26 24V40C26 41.1046 26.8954 42 28 42C29.1046 42 30 41.1046 30 40V24Z"
            fill="url(#paint0_linear_8023_18835)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_8023_18835"
              x1="28"
              y1="14"
              x2="28"
              y2="42"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#00C6FB" />
              <stop offset="1" stopColor="#2678F9" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default NoteIcon;
