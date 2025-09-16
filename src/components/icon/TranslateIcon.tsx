// "use client";

// import { SvgIcon, SvgIconProps } from "@mui/material";

// interface TranslateIconProps extends SvgIconProps {
//   active?: boolean;
// }

// function TranslateIcon({ active = false, ...props }: TranslateIconProps) {
//   return (
//     <SvgIcon {...props}>
//       {active ? (
//         <></>
//       ) : (
//         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//           <path
//             d="M4.83301 5.98341H8.58301M13.1663 5.98341H11.083M8.58301 5.98341H11.083M8.58301 5.98341V4.83398M11.083 5.98341C10.6434 7.55533 9.72294 9.04125 8.67229 10.3471M5.99372 13.1673C6.84305 12.3863 7.80229 11.4285 8.67229 10.3471M8.67229 10.3471C8.13658 9.71904 7.38658 8.70285 7.17229 8.24308M8.67229 10.3471L10.2794 12.0179"
//             stroke="#777E90"
//             strokeWidth="1.25"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M1.08301 9.00065C1.08301 5.2687 1.08301 3.40272 2.24238 2.24335C3.40175 1.08398 5.26772 1.08398 8.99967 1.08398C12.7316 1.08398 14.5976 1.08398 15.757 2.24335C16.9163 3.40272 16.9163 5.2687 16.9163 9.00065C16.9163 12.7326 16.9163 14.5986 15.757 15.7579C14.5976 16.9173 12.7316 16.9173 8.99967 16.9173C5.26772 16.9173 3.40175 16.9173 2.24238 15.7579C1.08301 14.5986 1.08301 12.7326 1.08301 9.00065Z"
//             stroke="#777E90"
//             strokeWidth="1.25"
//           />
//         </svg>
//       )}
//     </SvgIcon>
//   );
// }

// export default TranslateIcon;


"use client";

import { SvgIcon, SvgIconProps } from "@mui/material";

interface TranslateIconProps extends SvgIconProps {
  active?: boolean;
  iconWidth?: number | string;
  iconHeight?: number | string;
}

function TranslateIcon({ active = false, iconWidth = 18, iconHeight = 18, sx, ...props }: TranslateIconProps) {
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
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">
          <path
            d="M4.83301 5.98341H8.58301M13.1663 5.98341H11.083M8.58301 5.98341H11.083M8.58301 5.98341V4.83398M11.083 5.98341C10.6434 7.55533 9.72294 9.04125 8.67229 10.3471M5.99372 13.1673C6.84305 12.3863 7.80229 11.4285 8.67229 10.3471M8.67229 10.3471C8.13658 9.71904 7.38658 8.70285 7.17229 8.24308M8.67229 10.3471L10.2794 12.0179"
            stroke="#777E90"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1.08301 9.00065C1.08301 5.2687 1.08301 3.40272 2.24238 2.24335C3.40175 1.08398 5.26772 1.08398 8.99967 1.08398C12.7316 1.08398 14.5976 1.08398 15.757 2.24335C16.9163 3.40272 16.9163 5.2687 16.9163 9.00065C16.9163 12.7326 16.9163 14.5986 15.757 15.7579C14.5976 16.9173 12.7316 16.9173 8.99967 16.9173C5.26772 16.9173 3.40175 16.9173 2.24238 15.7579C1.08301 14.5986 1.08301 12.7326 1.08301 9.00065Z"
            stroke="#777E90"
            strokeWidth="1.25"
          />
        </svg>
      )}
    </SvgIcon>
  );
}

export default TranslateIcon;