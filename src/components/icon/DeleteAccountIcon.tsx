"use client";

import { Badge, IconButton, IconButtonProps, SvgIcon, SvgIconProps } from "@mui/material";

interface DeleteAccountIconProps extends Omit<IconButtonProps, "children"> {
  active?: boolean;
  badgeContent?: number;
  svgProps?: SvgIconProps & {
    iconWidth?: number | string;
    iconHeight?: number | string;
  };
  iconColor?: string;
}

function DeleteAccountIcon({
  active = false,
  badgeContent = 0,
  svgProps = {},
  iconColor = "#141718",
  ...props
}: DeleteAccountIconProps) {
  const { iconWidth = 24, iconHeight = 24, sx, ...restSvgProps } = svgProps;
  const CustomIcon = (
    <SvgIcon
      sx={{
        width: iconWidth,
        height: iconHeight,
        ...sx,
      }}
      {...restSvgProps}
    >
      {active ? (
        <></>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="9.99935" cy="5.0013" r="3.33333" stroke="#DE2C00" strokeWidth="1.25" />
          <path
            d="M11.666 17.3607C11.1379 17.4505 10.5785 17.4987 9.99935 17.4987C6.77769 17.4987 4.16602 16.0063 4.16602 14.1654C4.16602 12.3244 6.77769 10.832 9.99935 10.832C11.4273 10.832 12.7354 11.1252 13.7493 11.612"
            stroke="#DE2C00"
            strokeWidth="1.25"
          />
          <circle cx="14.1673" cy="15.0013" r="3.33333" stroke="#DE2C00" strokeWidth="1.25" />
          <path
            d="M13.0547 13.8906L15.2769 16.1128M15.2772 13.8906L13.055 16.1128"
            stroke="#DE2C00"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SvgIcon>
  );
  return (
    <IconButton color="inherit" {...props} sx={{ padding: 0 }}>
      {badgeContent > 0 ? (
        <Badge badgeContent={badgeContent} color="error">
          {CustomIcon}
        </Badge>
      ) : (
        CustomIcon
      )}
    </IconButton>
  );
}

export default DeleteAccountIcon;
