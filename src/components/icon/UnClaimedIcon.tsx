"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface UnClaimedIconProps extends SvgIconProps {
  active?: boolean;
}

function UnClaimedIcon({ active = false, ...props }: UnClaimedIconProps) {
  return (
    <SvgIcon {...props}>
      <svg xmlns="http://www.w3.org/2000/svg" width="23" height="22" viewBox="0 0 23 22" fill="none">
        <circle cx="11.5007" cy="11.0007" r="8.16667" fill="#FFF4CC" stroke="#C7A737" />
        <g filter="url(#filter0_d_7111_32740)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.4533 6.85973C10.912 6.04415 12.0863 6.04415 12.545 6.85973L15.8932 12.8121C16.3432 13.612 15.7651 14.6004 14.8473 14.6004H8.15097C7.23317 14.6004 6.65512 13.612 7.10508 12.8121L10.4533 6.85973ZM12.0991 12.8004C12.0991 13.1318 11.8305 13.4004 11.4991 13.4004C11.1677 13.4004 10.8991 13.1318 10.8991 12.8004C10.8991 12.4691 11.1677 12.2004 11.4991 12.2004C11.8305 12.2004 12.0991 12.4691 12.0991 12.8004ZM11.4991 8.00044C11.1677 8.00044 10.8991 8.26907 10.8991 8.60044V10.4004C10.8991 10.7318 11.1677 11.0004 11.4991 11.0004C11.8305 11.0004 12.0991 10.7318 12.0991 10.4004V8.60044C12.0991 8.26907 11.8305 8.00044 11.4991 8.00044Z"
            fill="url(#paint0_linear_7111_32740)"
          />
        </g>
        <defs>
          <filter
            id="filter0_d_7111_32740"
            x="6.44922"
            y="6.24805"
            width="10.0996"
            height="9.35156"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="0.5" />
            <feGaussianBlur stdDeviation="0.25" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_7111_32740" />
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_7111_32740" result="shape" />
          </filter>
          <linearGradient
            id="paint0_linear_7111_32740"
            x1="11.4991"
            y1="6.24805"
            x2="11.4991"
            y2="14.6004"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#CCAC3B" />
            <stop offset="1" stopColor="#725A03" />
          </linearGradient>
        </defs>
      </svg>
    </SvgIcon>
  );
}

export default UnClaimedIcon;
