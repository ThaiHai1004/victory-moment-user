"use client";

import { SocialIcons } from "@/components/common/IconSocial";
import { Button, ButtonProps, styled } from "@mui/material";
import React from "react";

export interface NxButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: "primary" | "secondary" | "social" | "outlined" | "text" | "interest";
  socialProvider?: "facebook" | "google" | "linkedin" | "github" | "apple";
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  iconColor?: string;
  nxColor?: string;
  nxBackgroundColor?: string;
  nxBorderColor?: string;
}

const IconWrapper = styled("span")<{ iconColor?: string }>(({ iconColor }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    color: iconColor || "inherit",
  },
}));

// Styled Button with custom variants
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const StyledNxButton: any = styled(Button, {
  shouldForwardProp: (prop) => !["variant", "fullWidth", "loading", "iconColor"].includes(prop as string),
})<NxButtonProps>(({ theme, variant = "primary", fullWidth }) => {
  const baseStyles = {
    borderRadius: theme.spacing(6),
    textTransform: "none" as const,
    fontWeight: 500,
    padding: "14px 24px",
    transition: theme.transitions.create(["background-color", "transform", "box-shadow"], {
      duration: theme.transitions.duration.standard,
    }),
    ...(fullWidth && { width: "100%" }),
    [theme.breakpoints.down("sm")]: {
    },
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const variantStyles: any = {
    primary: {
      ...baseStyles,
      // backgroundColor: theme.palette.common.black,
      // color: theme.palette.common.white,
      // "&:hover": {
      //   backgroundColor: prop.nxBackgroundColor[800],
      //   transform: "translateY(-1px)",
      //   boxShadow: theme.shadows[4],
      // },
      "&:active": {
        transform: "translateY(0)",
        boxShadow: theme.shadows[2],
      },
      "&:disabled": {
        backgroundColor: theme.palette.grey[400],
        color: theme.palette.grey[600],
      },
    },
    secondary: {
      ...baseStyles,
      backgroundColor: "transparent",
      color: theme.palette.primary.main,
      border: `1px solid ${theme.palette.primary.main}`,
      "&:hover": {
        backgroundColor: theme.palette.primary.light,
        color: theme.palette.primary.contrastText,
        borderColor: theme.palette.primary.dark,
      },
      "&:disabled": {
        borderColor: theme.palette.grey[400],
        color: theme.palette.grey[600],
      },
    },
    social: {
      ...baseStyles,
      // backgroundColor: theme.palette.common.white,
      // color: theme.palette.text.primary,
      // border: `1px solid ${theme.palette.grey[300]}`,
      // boxShadow: "none",
      flexDirection: "column",
      backgroundColor: "transparent",
      color: theme.palette.text.primary,
      border: "none",
      boxShadow: "none",
      padding: theme.spacing(1),
      height: "auto",
      "& .MuiButton-startIcon": {
        margin: 0,
        padding: theme.spacing(1.5),
        border: `1px solid ${theme.palette.grey[300]}`,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: theme.spacing(1),
        transition: theme.transitions.create(["background-color", "box-shadow"]),
      },
      "&:hover": {
        backgroundColor: "transparent",
        boxShadow: "none",
      },
      "&:hover .MuiButton-startIcon": {
        backgroundColor: theme.palette.grey[50],
        borderColor: theme.palette.grey[400],
        transform: "translateY(-1px)",
        boxShadow: theme.shadows[1],
      },
      "&:active .MuiButton-startIcon": {
        transform: "translateY(0)",
        boxShadow: theme.shadows[1],
      },
      "&:disabled": {
        borderColor: theme.palette.grey[300],
        color: theme.palette.grey[600],
      },
    },
    outlined: {
      ...baseStyles,
      // backgroundColor: "transparent",
      // color: theme.palette.text.primary,
      // backgroundColor:  prop.nxBackgroundColor,

      border: `1px solid ${theme.palette.grey[300]}`,
      "&:hover": {
        backgroundColor: theme.palette.grey[50],
        borderColor: theme.palette.grey[400],
      },
      "&:disabled": {
        borderColor: theme.palette.grey[400],
        color: theme.palette.grey[600],
      },
    },
    text: {
      ...baseStyles,
      backgroundColor: "transparent",
      color: theme.palette.text.primary,
      "&:hover": {
        backgroundColor: theme.palette.grey[100],
      },
      "&:disabled": {
        color: theme.palette.grey[600],
      },
    },
    interest: {
      ...baseStyles,
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 8px",
      borderRadius: "999px",
      backgroundColor: "#F4F5F6",
      color: "#141718",
      fontWeight: 400,
      fontSize: 14,
      boxShadow: "none",
      minHeight: "unset",
      lineHeight: "normal",
      "&:hover": {
        backgroundColor: "#E0E2E5",
        boxShadow: "none",
      },
    },
  };

  return variantStyles[variant] || baseStyles;
});

// Loading spinner component
// const LoadingSpinner = () => (
//   <svg
//     width="16"
//     height="16"
//     viewBox="0 0 24 24"
//     fill="none"
//     style={{ animation: "spin 1s linear infinite" }}
//     aria-label="Loading spinner"
//   >
//     <circle
//       cx="12"
//       cy="12"
//       r="10"
//       stroke="currentColor"
//       strokeWidth="4"
//       strokeDasharray="32"
//       strokeDashoffset="32"
//     >
//       <animate
//         attributeName="stroke-dasharray"
//         dur="2s"
//         values="0 32;16 16;0 32;0 32"
//         repeatCount="indefinite"
//       />
//       <animate
//         attributeName="stroke-dashoffset"
//         dur="2s"
//         values="0;-16;-32;-32"
//         repeatCount="indefinite"
//       />
//     </circle>
//   </svg>
// );

// Memoized NxButton component
const NxButton: React.FC<NxButtonProps> = ({
  children,
  variant = "primary",
  socialProvider,
  loading = false,
  startIcon,
  endIcon,
  iconColor,
  disabled,
  nxColor,
  nxBackgroundColor,
  nxBorderColor,
  sx,
  ...props
}) => {
  // Determine the icon to display based on socialProvider or custom icons
  const buttonStartIcon = socialProvider ? (
    <IconWrapper iconColor={iconColor}>{SocialIcons[socialProvider]}</IconWrapper>
  ) : startIcon ? (
    <IconWrapper iconColor={iconColor}>{startIcon}</IconWrapper>
  ) : undefined;

  const buttonEndIcon = endIcon ? <IconWrapper iconColor={iconColor}>{endIcon}</IconWrapper> : undefined;

  return (
    <StyledNxButton
      variant={variant}
      disabled={disabled || loading}
      startIcon={buttonStartIcon}
      endIcon={buttonEndIcon}
      disableRipple={variant === "social"}
      // sx={{
      //   py: 1.5,
      //   fontSize: "1rem",
      //   backgroundColor: nxBackgroundColor,
      //   color: nxColor,
      //   border: nxBorderColor ? `1px solid ${nxBorderColor}` : undefined,
      // }}
      sx={{
        // Chỉ áp dụng các style này nếu chúng được truyền vào, nếu không sẽ dùng style của variant
        ...(nxBackgroundColor && { backgroundColor: nxBackgroundColor }),
        ...(nxColor && { color: nxColor }),
        ...(nxBorderColor && { border: `1px solid ${nxBorderColor}` }),
        ...sx, // Hợp nhất với sx được truyền từ bên ngoài
      }}
      // sx={{
      //   ...sx,
      //   "@keyframes spin": {
      //     "0%": { transform: "rotate(0deg)" },
      //     "100%": { transform: "rotate(360deg)" },
      //   },
      // }}
      // aria-busy={loading ? "true" : undefined}
      {...props}
    >
      {/* {loading ? "Loading..." : children} */}
      {children}
    </StyledNxButton>
  );
};

export default NxButton;
