"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface AvatarGuestProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function AvatarGuest({ active = false, width = 20, height = 20, sx, ...props }: AvatarGuestProps) {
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
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_7111_42635)">
            <path
              d="M20 39.375C30.7005 39.375 39.375 30.7005 39.375 20C39.375 9.29948 30.7005 0.625 20 0.625C9.29948 0.625 0.625 9.29948 0.625 20C0.625 30.7005 9.29948 39.375 20 39.375Z"
              fill="#F8E9ED"
            />
            <path
              d="M35.5505 31.5468C33.7435 29.1275 31.3971 27.1631 28.6979 25.8097C25.9986 24.4562 23.0209 23.7509 20.0013 23.75C16.9817 23.7491 14.0036 24.4524 11.3035 25.8042C8.60336 27.156 6.25577 29.1189 4.44727 31.537C6.24658 33.9674 8.59033 35.9423 11.2906 37.3034C13.9908 38.6646 16.9725 39.3741 19.9964 39.375C23.0203 39.376 26.0024 38.6683 28.7035 37.3089C31.4046 35.9494 33.7496 33.976 35.5505 31.5468Z"
              fill="url(#paint0_linear_7111_42635)"
            />
            <path
              d="M20 21.25C24.1421 21.25 27.5 17.8921 27.5 13.75C27.5 9.60786 24.1421 6.25 20 6.25C15.8579 6.25 12.5 9.60786 12.5 13.75C12.5 17.8921 15.8579 21.25 20 21.25Z"
              fill="url(#paint1_linear_7111_42635)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_7111_42635"
              x1="35.5505"
              y1="39.375"
              x2="-1.97222"
              y2="20.3854"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#E61D57" />
              <stop offset="1" stopColor="#BB2649" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_7111_42635"
              x1="27.5"
              y1="21.25"
              x2="6.14939"
              y2="15.8219"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#E61D57" />
              <stop offset="1" stopColor="#BB2649" />
            </linearGradient>
            <clipPath id="clip0_7111_42635">
              <rect width="40" height="40" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default AvatarGuest;
