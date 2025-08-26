"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Masonry from "@mui/lab/Masonry";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import CalenderIcon from "../../../../public/icons/calender_corner.svg";
import { Awards } from "@/data-access/generated/controller-types";
import { FormatDateTime } from "@/utils/formatter";

type IProps = {
  data: Awards[];
};

const CornerGridBox = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "830px",
}));

export default function CornerGrid({ data }: IProps) {
  const colCount = React.useMemo(() => {
    const length = data.length;
    if (length <= 3) return 1;
    if (length >= 4 && length <= 8) return 2;
    if (length > 8) return 3;
    return 2;
  }, [data.length]);

  return (
    <CornerGridBox>
      <Masonry columns={colCount} spacing={2}>
        {data.map((item, index) => (
          <div key={index}>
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
            <p className="m-0 pt-10">{item.name}</p>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.7 }}>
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

const itemData = [
  { img: "https://images.unsplash.com/photo-1518756131217-31eb79b20e8f", title: "Fern" },
  { img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f", title: "Snacks" },
  { img: "https://images.unsplash.com/photo-1597645587822-e99fa5d45d25", title: "Mushrooms" },
  { img: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383", title: "Tower" },
  // { img: "https://images.unsplash.com/photo-1627000086207-76eabf23aa2e", title: "Camping Car" },
  // { img: "https://images.unsplash.com/photo-1533827432537-70133748f5c8", title: "Hats" },
  // { img: "https://images.unsplash.com/photo-1567306301408-9b74779a11af", title: "Tomato basil" },
  // { img: "https://images.unsplash.com/photo-1627328561499-a3584d4ee4f7", title: "Mountain" },
  // { img: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6", title: "Bike" },
];
