"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface TickNotificationProps extends SvgIconProps {
  active?: boolean;
}

function TickNotification({ active = false, ...props }: TickNotificationProps) {
  return (
    <SvgIcon {...props}>
      {active ? (
        <></>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M14.3945 8.21289C14.6785 7.92887 15.1398 7.92887 15.4238 8.21289C15.7075 8.49679 15.7074 8.95722 15.4238 9.24121L8.15039 16.5146C7.86641 16.7983 7.406 16.7984 7.12207 16.5146L4.21289 13.6055C3.92887 13.3215 3.92887 12.8602 4.21289 12.5762C4.49679 12.2925 4.95722 12.2926 5.24121 12.5762L7.63672 14.9717L14.3945 8.21289ZM18.7588 8.21289C19.0428 7.92909 19.5032 7.92895 19.7871 8.21289C20.0711 8.49683 20.0709 8.95718 19.7871 9.24121L12.5146 16.5146C12.2306 16.7987 11.7694 16.7987 11.4854 16.5146C11.2013 16.2306 11.2013 15.7694 11.4854 15.4854L18.7588 8.21289Z"
            fill="#777E90"
          />
        </svg>
      )}
    </SvgIcon>
  );
}

export default TickNotification;
