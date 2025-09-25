"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface ClaimedIconProps extends SvgIconProps {
  active?: boolean;
}

function ClaimedIcon({ active = false, ...props }: ClaimedIconProps) {
  return (
    <SvgIcon {...props}>
      <svg xmlns="http://www.w3.org/2000/svg" width="23" height="22" viewBox="0 0 23 22" fill="none">
        <circle cx="11.5026" cy="11.0007" r="8.16667" fill="#C5E9CA" stroke="#33B64F" />
        <g filter="url(#filter0_d_7111_32776)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.525 8.17574C15.7594 8.41005 15.7594 8.78995 15.525 9.02426L10.725 13.8243C10.4907 14.0586 10.1108 14.0586 9.87652 13.8243L7.47652 11.4243C7.2422 11.1899 7.2422 10.8101 7.47652 10.5757C7.71083 10.3414 8.09073 10.3414 8.32505 10.5757L10.3008 12.5515L14.6765 8.17574C14.9108 7.94142 15.2907 7.94142 15.525 8.17574Z"
            fill="url(#paint0_linear_7111_32776)"
          />
        </g>
        <defs>
          <filter
            id="filter0_d_7111_32776"
            x="6.80078"
            y="8"
            width="9.40039"
            height="7"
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
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_7111_32776" />
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_7111_32776" result="shape" />
          </filter>
          <linearGradient
            id="paint0_linear_7111_32776"
            x1="11.5008"
            y1="8"
            x2="11.5008"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7DDA9D" />
            <stop offset="1" stopColor="#1F7F40" />
          </linearGradient>
        </defs>
      </svg>
    </SvgIcon>
  );
}

export default ClaimedIcon;
