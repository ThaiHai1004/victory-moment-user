"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface LogoutIconProps extends SvgIconProps {
  active?: boolean;
}

function LogoutIcon({ active = false, ...props }: LogoutIconProps) {
  return (
    <SvgIcon {...props}>
      {active ? (
        <></>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 16.6673C6.3181 16.6673 3.33333 13.6825 3.33333 10.0007C3.33333 6.31875 6.3181 3.33398 10 3.33398"
            stroke="#DE2C00"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M8.33268 10H16.666M16.666 10L14.166 7.5M16.666 10L14.166 12.5"
            stroke="#DE2C00"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SvgIcon>
  );
}



export default LogoutIcon;