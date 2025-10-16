"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface UnreadNotificationIconProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function UnreadNotificationIcon({
  active = false,
  width = 20,
  height = 20,
  sx,
  ...props
}: UnreadNotificationIconProps) {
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
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="48" height="48" rx="16" fill="#FFF9E7" />
          <path
            d="M34.8439 29.9517C35.1742 25.8204 34.7108 18.2285 34.1822 16.0347C33.8474 14.3874 32.8894 12.7767 31.593 11.4963C30.2965 10.216 28.7215 9.34275 27.1287 9.099L27.0796 9.09185C25.1367 8.80078 24.4903 8.80614 24.009 8.80078C23.1617 8.80614 22.7331 8.80078 20.7903 9.09185L20.7412 9.099C19.151 9.34275 17.5822 10.2195 16.2769 11.4963C14.9715 12.7731 14.0215 14.3874 13.6876 16.0347C13.1599 18.2276 12.6965 25.7597 13.0269 29.891L23.9331 30.9624L34.8439 29.9517Z"
            fill="url(#paint0_linear_7111_42896)"
          />
          <path
            d="M19.9199 35.0119V32.4932H27.9556V35.0119C27.8181 37.2441 25.9914 39.1575 23.9378 39.1592C21.8842 39.1592 20.0592 37.2405 19.9199 35.0119Z"
            fill="url(#paint1_linear_7111_42896)"
          />
          <path
            d="M36.3848 29.7275C36.5677 29.7111 36.752 29.7207 36.9321 29.7561C37.7428 29.9213 38.3062 30.5293 38.2857 31.3061C38.2786 31.6001 38.267 31.8939 38.2509 32.1873C38.2107 32.8936 37.5036 33.5597 36.7259 33.6329C28.2211 34.4132 19.6628 34.4132 11.158 33.6329C10.3794 33.5597 9.6732 32.8936 9.63302 32.1873C9.61695 31.8936 9.60534 31.6007 9.5982 31.3061C9.57766 30.5302 10.1411 29.9213 10.9518 29.7561C11.1319 29.7207 11.3162 29.7111 11.4991 29.7275C12.4741 29.8043 17.2134 30.1454 23.9419 30.1454C30.6705 30.1454 35.4098 29.8043 36.3848 29.7275Z"
            fill="url(#paint2_linear_7111_42896)"
          />
          <circle cx="34" cy="13" r="5.5" fill="#FF4310" stroke="white" />
          <defs>
            <linearGradient
              id="paint0_linear_7111_42896"
              x1="17.9278"
              y1="19.8816"
              x2="27.2385"
              y2="19.8816"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FEF0AE" />
              <stop offset="1" stopColor="#FAC600" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_7111_42896"
              x1="27.8574"
              y1="38.4842"
              x2="21.7717"
              y2="32.3985"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#34344F" />
              <stop offset="0.54" stopColor="#353551" />
              <stop offset="1" stopColor="#666684" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_7111_42896"
              x1="13.7829"
              y1="30.8952"
              x2="14.7495"
              y2="37.3009"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFC200" />
              <stop offset="0.268" stopColor="#FFBB00" />
              <stop offset="0.659" stopColor="#FFA801" />
              <stop offset="1" stopColor="#FF9102" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default UnreadNotificationIcon;
