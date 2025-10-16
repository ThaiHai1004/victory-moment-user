"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface LogoVMProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
}

function LogoVM({ active = false, width = 20, height = 20, sx, ...props }: LogoVMProps) {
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
          <path
            d="M28.1939 23.5917C29.3224 29.4919 27.1535 34.7249 25.5159 37.7139C27.4075 28.734 23.8678 20.407 17.5984 17.3727C13.2982 15.2919 8.88663 16.2662 7.04556 16.7987C4.69661 12.5673 2.34766 8.33577 0 4.10429C14.8219 4.74173 26.2142 13.2345 28.1952 23.5904L28.1939 23.5917ZM30.2514 6.71366C25.4731 11.9039 27.5124 18.9261 27.6122 19.2488C27.6031 18.8225 27.5772 12.5375 32.4772 9.46296C34.7355 8.04556 37.0391 7.93932 38.1948 7.9743C38.5744 6.22521 38.9553 4.47613 39.3349 2.72705C38.4345 2.74519 33.7379 2.92528 30.2514 6.71366Z"
            fill="url(#paint0_linear_8558_4763)"
          />
          <path
            d="M35.8612 8.59229C34.7107 9.08073 32.6882 10.1522 31.1737 12.3314C31.1737 12.3314 28.9763 15.5096 29.2743 20.1531C29.3507 21.3463 29.5593 22.1056 29.685 22.7015C30.1851 25.0712 30.2071 28.7275 27.8789 34.2183C29.6565 29.111 29.5386 25.4742 29.0592 23.0475C28.8882 22.1807 28.6576 21.4007 28.6057 20.0676C28.4179 15.244 30.9016 12.0581 30.9016 12.0581C32.5651 9.94102 34.6913 9.0004 35.8612 8.59488V8.59229Z"
            fill="#BB274A"
          />
          <defs>
            <linearGradient
              id="paint0_linear_8558_4763"
              x1="19.6675"
              y1="2.72705"
              x2="19.6675"
              y2="37.7139"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F5DF4D" />
              <stop offset="0.24" stopColor="#E3A64C" />
              <stop offset="0.49" stopColor="#D2704B" />
              <stop offset="0.72" stopColor="#C5484A" />
              <stop offset="0.89" stopColor="#BD2F4A" />
              <stop offset="1" stopColor="#BB274A" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </SvgIcon>
  );
}

export default LogoVM;
