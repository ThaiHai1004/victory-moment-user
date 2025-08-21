"use client";
import { Box, Divider, Paper, Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";

const Container = styled("div")(({ theme }) => ({
  width: 500,
  [theme.breakpoints.down("sm")]: { width: "100%" },
}));

export default function Loading() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
      <Container>
        <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: "background.paper" }}>
          <Skeleton animation="wave" variant="text" width={160} height={28} />

          <Divider sx={{ my: 1 }} />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mt: 1,
            }}
          >
            <Skeleton animation="wave" variant="text" width={180} height={22} />

            <Skeleton animation="wave" variant="rectangular" width={44} height={24} sx={{ borderRadius: 999 }} />
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
