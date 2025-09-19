import { SvgIcon, SvgIconProps } from "@mui/material";

interface FacebookIconProps extends SvgIconProps {
  active?: boolean;
  width?: number | string;
  height?: number | string;
  onClick?: () => void;
}

function FacebookIcon({ active = false, width = 20, height = 20, sx, onClick, ...props }: FacebookIconProps) {
  return (
    <SvgIcon
      sx={{
        width: width,
        height: height,
        ...sx,
      }}
      onClick={onClick}
      {...props}
    >
      {active ? (
        <></>
      ) : (
        <svg width="49" height="48" viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M48.5 24C48.5 10.7462 37.7538 0 24.5 0C11.2462 0 0.5 10.7462 0.5 24C0.5 35.9781 9.27514 45.9075 20.7503 47.7097V30.9391H14.655V24H20.7503V18.7113C20.7503 12.6969 24.3346 9.37252 29.8157 9.37252C32.4415 9.37252 35.1888 9.84165 35.1888 9.84165V15.748H32.1614C29.1812 15.748 28.2497 17.5975 28.2497 19.4977V24H34.9053L33.8421 30.9391H28.2497V47.7097C39.7249 45.9108 48.5 35.9814 48.5 24Z"
            fill="#1977F3"
          />
          <path
            d="M33.8434 30.9391L34.9066 24H28.251V19.4977C28.251 17.6009 29.1791 15.748 32.1626 15.748H35.1901V9.84169C35.1901 9.84169 32.4428 9.37256 29.817 9.37256C24.3359 9.37256 20.7516 12.6936 20.7516 18.7113V24H14.6562V30.9391H20.7516V47.7098C21.9734 47.9022 23.2255 48 24.5013 48C25.777 48 27.0292 47.8988 28.251 47.7098V30.9391H33.8434Z"
            fill="#FEFEFE"
          />
        </svg>
      )}
    </SvgIcon>
  );
}


export default FacebookIcon;