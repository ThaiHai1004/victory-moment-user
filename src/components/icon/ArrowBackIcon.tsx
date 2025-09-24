"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface ArrowBackIconProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function ArrowBackIcon({ active = false, width = 20, height = 20, sx, ...props }: ArrowBackIconProps) {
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M9.31708 12L14.7593 17.5555C15.1187 17.9225 15.0701 18.4748 14.6508 18.7893C14.2315 19.1038 13.6002 19.0613 13.2407 18.6944L7.24074 12.5694C6.91975 12.2418 6.91975 11.7582 7.24074 11.4306L13.2407 5.30557C13.6002 4.93866 14.2315 4.89617 14.6508 5.21067C15.0701 5.52516 15.1187 6.07755 14.7593 6.44446L9.31708 12Z"
            fill="currentColor"
          />
        </svg>
      )}
    </SvgIcon>
  );
}

export default ArrowBackIcon;
