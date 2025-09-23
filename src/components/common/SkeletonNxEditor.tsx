import { Box, Skeleton } from "@mui/material";

const SkeletonNxEditor = () => {
  return (
    <Box
      sx={{
        padding: "24px",
        backgroundColor: "#fff",
        borderRadius: "8px",
        border: "1px solid #e0e0e0",
        my: 4,
        "@media (max-width:600px)": {
          padding: "16px",
        },
      }}
    >
      <Box sx={{ mb: 2, pb: 2, borderBottom: "1px solid #f0f0f0" }}>
        <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} variant="rectangular" width={32} height={32} sx={{ borderRadius: "4px" }} />
          ))}
        </Box>
      </Box>

      <Box sx={{ minHeight: "250px" }}>
        <Skeleton variant="text" sx={{ fontSize: "1.5rem", mb: 2, width: "50%" }} />
        {[...Array(8)].map((_, i) => (
          <Skeleton
            key={i}
            variant="text"
            sx={{
              mb: 1,
              width: i % 3 === 0 ? "80%" : i % 4 === 0 ? "60%" : "95%",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default SkeletonNxEditor;
