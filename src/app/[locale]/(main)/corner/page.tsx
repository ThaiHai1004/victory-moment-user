import Corner from "@/features/corner/components/Corner";
import { Box } from "@mui/material";

export const metadata = {
  title: "My corner",
};

export default function CornerPage() {
  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <Corner />
    </Box>
  );
}
