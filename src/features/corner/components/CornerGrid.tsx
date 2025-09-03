"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Masonry from "@mui/lab/Masonry";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import CalenderIcon from "../../../../public/icons/calender_corner.svg";
import { Awards } from "@/data-access/generated/controller-types";
import { FormatDateTime } from "@/utils/formatter";
import { useRouter } from "next/navigation";

type IProps = {
  data: Awards[];
};

const CornerGridBox = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "830px",
}));

export default function CornerGrid({ data }: IProps) {
  const router = useRouter();

  const colCount = React.useMemo(() => {
    const length = data.length;
    if (length <= 3) return 1;
    if (length >= 4 && length <= 8) return 2;
    if (length > 8) return 3;
    return 2;
  }, [data.length]);

  const handleDetail = (id: string) => {
    router.push(`/corner/${id}`);
  };

  return (
    <CornerGridBox>
      <Masonry columns={colCount} spacing={2}>
        {data.map((item, index) => (
          <div
            key={index}
            onClick={() => {
              handleDetail(item.id);
            }}
          >
            <img
              srcSet={`${item.imageUrl}?w=162&auto=format&dpr=2 2x`}
              src={`${item.imageUrl}?w=162&auto=format`}
              alt={item.id}
              loading="lazy"
              style={{
                borderRadius: 12,
                display: "block",
                width: "100%",
                border: "1px solid #F4F5F6",
              }}
            />
            <p className="m-0 pt-10 pointer">{item.name}</p>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.7, cursor: "pointer" }}>
              <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
              <p className="m-0 text-muted pl-6">
                {item.receivers && item.receivers[0] && item.receivers[0].createdAt
                  ? FormatDateTime(item.receivers[0].createdAt)
                  : "--"}
              </p>
            </Box>
          </div>
        ))}
      </Masonry>
    </CornerGridBox>
  );
}
