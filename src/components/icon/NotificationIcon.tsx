"use client";

import { Badge, IconButton, IconButtonProps, SvgIcon, SvgIconProps } from "@mui/material";

interface NotificationIconProps extends Omit<IconButtonProps, "children"> {
  active?: boolean;
  badgeContent?: number;
  svgProps?: SvgIconProps & {
    iconWidth?: number | string;
    iconHeight?: number | string;
  };
  iconColor?: string;
}

function NotificationIcon({
  active = false,
  badgeContent = 0,
  svgProps = {},
  iconColor = "#141718",
  ...props
}: NotificationIconProps) {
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
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M18.7491 9.70957V9.00497C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00497V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z"
            stroke={iconColor}
            strokeWidth="1.5"
          />
          <path
            d="M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19"
            stroke={iconColor}
            strokeWidth="1.5"
            strokeLinecap="round"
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

export default NotificationIcon;