"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface ProfileIconProps extends SvgIconProps {
  active?: boolean; 
  iconWidth?: number | string;
  iconHeight?: number | string;
}

function ProfileIcon({ active = false, iconWidth = 20, iconHeight = 20, sx, ...props }: ProfileIconProps) {
  return (
    <SvgIcon 
      sx={{ 
        width: iconWidth, 
        height: iconHeight,
        ...sx 
      }} 
      {...props}
    >
      {active ? (
        <></>
      ) : (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="7.5" r="2.5" stroke="#777E90" strokeWidth="1.25" />
          <circle cx="9.99935" cy="9.99935" r="8.33333" stroke="#777E90" strokeWidth="1.25" />
          <path
            d="M14.974 16.6667C14.8414 14.2571 14.1037 12.5 9.99971 12.5C5.89576 12.5 5.15801 14.2571 5.02539 16.6667"
            stroke="#777E90"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      )}
    </SvgIcon>
  );
}

export default ProfileIcon;