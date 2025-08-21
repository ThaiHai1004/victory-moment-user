import HomeLayout from "@/features/post/components/HomeLayout";
import { Box } from "@mui/material";

export const metadata = {
  title: "Victory Moment",
};

export default function HomePage() {
  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <HomeLayout />
    </Box>
  );
}
