"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { BProgress } from "@bprogress/core";
import { Box, FormControlLabel, FormGroup, Switch } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  "& .MuiSwitch-switchBase": {
    margin: 1,
    padding: 0,
    transform: "translateX(6px)",
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(22px)",
      "& .MuiSwitch-thumb:before": {
        backgroundImage: `url('/images/vn-flag.svg')`,
      },
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "#e0e2e5",
        ...theme.applyStyles("dark", {
          backgroundColor: "#8796A5",
        }),
      },
    },
  },
  "& .MuiSwitch-thumb": {
    backgroundColor: "#fff",
    width: 32,
    height: 32,
    borderRadius: "50%",
    position: "relative",
    "&::before": {
      content: "''",
      position: "absolute",
      width: "20px",
      height: "20px",
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "contain",
      backgroundImage: `url('/images/en-flag.svg')`,
    },
    ...theme.applyStyles("dark", {
      backgroundColor: "#e0e2e5",
    }),
  },
  "& .MuiSwitch-track": {
    opacity: 1,
    backgroundColor: "#e0e2e5",
    borderRadius: 20 / 2,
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
    const newLocale = currentLocale === "vi" ? "en" : "vi";
    BProgress.start();
    router.push(pathname, { locale: newLocale });
  };

  const handleChange = (event: React.SyntheticEvent) => {
    BProgress.start();
    const target = event.target as HTMLInputElement;
    setValue(target.checked);
  };

  const current = locales.find((l) => l.code === currentLocale);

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
