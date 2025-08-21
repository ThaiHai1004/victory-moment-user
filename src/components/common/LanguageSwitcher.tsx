"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { Box, FormControlLabel, FormGroup, Switch } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 102,
  height: 38,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    margin: 2,
    padding: 0,
    transform: "translateX(6px)",
    "&.Mui-checked": {
      transform: "translateX(38px)",
      "& .MuiSwitch-thumb": {
        "&::before": {
          backgroundImage: `url('/images/vn-flag.svg')`,
        },
        "&::after": {
          content: '"VI"',
          fontSize: "12px",
        },
      },
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "#E0E2E5",
        ...theme.applyStyles("dark", {
          backgroundColor: "#8796A5",
        }),
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 55,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.palette.background.paper,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    fontSize: "10px",
    fontWeight: "bold",
    color: theme.palette.text.primary,
    position: "relative",
    "&::before": {
      content: "''",
      display: "block",
      width: "14px",
      height: "14px",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "contain",
      backgroundImage: `url('/images/en-flag.svg')`,
    },
    "&::after": {
      content: '"EN"',
      display: "block",
      fontSize: "12px",
    },
    ...theme.applyStyles("dark", {
      backgroundColor: "#003892",
    }),
  },
  "& .MuiSwitch-track": {
    position: "absolute",
    top: 0,
    bottom: 0,
    height: "84%",
    width: "100%",
    margin: 0,
    opacity: 1,
    backgroundColor: "#E0E2E5",
    borderRadius: 20,
    ...theme.applyStyles("dark", {
      backgroundColor: "#8796A5",
    }),
  },
}));

const locales = [
  { code: "vi", label: "VN", flag: "/images/vn-flag.svg" },
  { code: "en", label: "EN", flag: "/images/en-flag.svg" },
];

type IProps = {
  value: boolean;
  setValue: (e: boolean) => void;
  isChange: boolean;
  loading: boolean;
};

export default function LanguageSwitcher({ value, setValue, isChange = true, loading }: IProps) {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const valueDefault = useRef<boolean>(value);

  const handleToggle = () => {
    console.log("currentLocale ====>", currentLocale);
    const newLocale = currentLocale === "vi" ? "en" : "vi";
    console.log("newLocale ====>", newLocale);
    router.replace(pathname, { locale: newLocale });
  };

  const handleChange = (event: React.SyntheticEvent) => {
    const target = event.target as HTMLInputElement;
    setValue(target.checked);
  };

  const current = locales.find((l) => l.code === currentLocale);

  console.log("currentLocale", currentLocale);

  if (!current) return null;

  return (
    <Box>
      {isChange ? (
        <button
          onClick={handleToggle}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 shadow-sm hover:shadow-md transition-all text-sm"
          style={{ marginLeft: "200px" }}
        >
          <Image src={current.flag} alt={current.label} width={20} height={20} className="rounded-full" />
          <span className="font-medium">{current.label}</span>
        </button>
      ) : (
        <FormGroup>
          <FormControlLabel
            label=""
            sx={{ m: 0 }}
            onChange={handleChange}
            control={<MaterialUISwitch sx={{ m: 1 }} defaultChecked={valueDefault.current} disabled={loading} />}
          />
        </FormGroup>
      )}
    </Box>
  );
}
