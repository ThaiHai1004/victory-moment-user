"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface WarningIconProps extends SvgIconProps {
  active?: boolean;
  width?: number;
  height?: number;
}

function WarningIcon({ active = false, width, height, ...props }: WarningIconProps) {
  const sx = {
    ...props.sx,
    width: width,
    height: height,
  };
  return (
    <SvgIcon {...props} sx={sx}>
      {active ? (
        <></>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" fill="none">
          <circle cx="28" cy="28" r="26" fill="#FFF4CC" />
          <circle cx="28" cy="28" r="27" stroke="#F8C715" strokeOpacity="0.5" strokeWidth="2" />
          <g filter="url(#filter0_d_7125_18645)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M24.8627 15.5779C26.239 13.1311 29.7618 13.1311 31.138 15.5779L41.1826 33.4348C42.5325 35.8346 40.7983 38.7998 38.0449 38.7998H17.9558C15.2025 38.7998 13.4683 35.8346 14.8182 33.4348L24.8627 15.5779ZM29.8002 33.4C29.8002 34.3941 28.9943 35.2 28.0002 35.2C27.0061 35.2 26.2002 34.3941 26.2002 33.4C26.2002 32.4059 27.0061 31.6 28.0002 31.6C28.9943 31.6 29.8002 32.4059 29.8002 33.4ZM28.0002 19C27.0061 19 26.2002 19.8059 26.2002 20.8V26.2C26.2002 27.1941 27.0061 28 28.0002 28C28.9943 28 29.8002 27.1941 29.8002 26.2V20.8C29.8002 19.8059 28.9943 19 28.0002 19Z"
              fill="url(#paint0_linear_7125_18645)"
            />
          </g>
          <defs>
            <filter
              id="filter0_d_7125_18645"
              x="12.8506"
              y="13.7428"
              width="30.2998"
              height="28.057"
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
              <feOffset dy="1.5" />
              <feGaussianBlur stdDeviation="0.75" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_7125_18645" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_7125_18645" result="shape" />
            </filter>
            <linearGradient
              id="paint0_linear_7125_18645"
              x1="28.0004"
              y1="13.7428"
              x2="28.0004"
              y2="38.7998"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#CCAC3B" />
              <stop offset="1" stopColor="#725A03" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default WarningIcon;
