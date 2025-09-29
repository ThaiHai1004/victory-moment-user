"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface SuccessIconProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function SuccessIcon({ active = false, width = 20, height = 20, sx, ...props }: SuccessIconProps) {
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
          <circle cx="28" cy="28" r="26" fill="#DAF6E4" />
          <circle cx="28" cy="28" r="27" stroke="#60D889" strokeOpacity="0.5" strokeWidth="2" />
          <g filter="url(#filter0_d_8233_18721)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M40.0732 19.5272C40.7761 20.2302 40.7761 21.3698 40.0732 22.0728L25.6732 36.4728C24.9702 37.1757 23.8305 37.1757 23.1276 36.4728L15.9276 29.2728C15.2247 28.5698 15.2247 27.4302 15.9276 26.7272C16.6305 26.0243 17.7702 26.0243 18.4732 26.7272L24.4004 32.6544L37.5276 19.5272C38.2305 18.8243 39.3702 18.8243 40.0732 19.5272Z"
              fill="url(#paint0_linear_8233_18721)"
            />
          </g>
          <defs>
            <filter
              id="filter0_d_8233_18721"
              x="13.9004"
              y="19"
              width="28.2002"
              height="21"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="1.5" />
              <feGaussianBlur stdDeviation="0.75" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_8233_18721" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_8233_18721" result="shape" />
            </filter>
            <linearGradient
              id="paint0_linear_8233_18721"
              x1="28.0004"
              y1="19"
              x2="28.0004"
              y2="37"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7DDA9D" />
              <stop offset="1" stopColor="#1F7F40" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default SuccessIcon;
