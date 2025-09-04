"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface ProfileIconProps extends SvgIconProps {
  active?: boolean;
}

function ProfileIcon({ active = false, ...props }: ProfileIconProps) {
  return (
    <SvgIcon {...props}>
      {active ? (
        <></>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="7.5" r="2.5" stroke="#777E90" strokeWidth="1.25" />
          <circle cx="10.0003" cy="9.99935" r="8.33333" stroke="#777E90" strokeWidth="1.25" />
          <path
            d="M14.975 16.6667C14.8424 14.2571 14.1046 12.5 10.0007 12.5C5.89674 12.5 5.15899 14.2571 5.02637 16.6667"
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
