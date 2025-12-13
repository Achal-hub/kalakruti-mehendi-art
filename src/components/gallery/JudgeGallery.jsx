// JudgeGallery.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const SAMPLE = [
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179830/products/c7_pj0pkc.jpg",
    title: "Bridal Mehendi Contest",
    subtitle: "Ahmedabad • Mar 2025",
    role: "Guest Judge",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179830/products/c6_sf1t14.jpg",
    title: "Festive Rangoli & Mehendi",
    subtitle: "Vadodara • Feb 2025",
    role: "Head Judge",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179829/products/c5_upefcj.jpg",
    title: "City Culture Fest",
    subtitle: "Surat • Jan 2025",
    role: "Judge",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179829/products/c4_nwbhlo.jpg",
    title: "Wedding Expo",
    subtitle: "Mumbai • Dec 2024",
    role: "Guest Judge",
  },
];

export default function JudgeGallery({ items }) {
  const data = Array.isArray(items) && items.length ? items : SAMPLE;
  const [openIndex, setOpenIndex] = useState(null);
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const handler = (e) => {
      if (openIndex === null) return;
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight")
        setOpenIndex((i) => Math.min(i + 1, data.length - 1));
      if (e.key === "ArrowLeft") setOpenIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openIndex, data.length]);

  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        py: { xs: 4, md: 8 },
        px: { xs: 2, md: 4 },
        backgroundColor: "#1b0f0c",
        backgroundImage: `
          radial-gradient(circle at top, rgba(245, 200, 150, 0.28), transparent 55%),
          radial-gradient(circle at bottom, rgba(120, 53, 15, 0.7), #1b0f0c 60%)
        `,
        position: "relative",
        color: "white",
        "&::before": {
          content: '""',
          position: "fixed",
          inset: 0,
          backgroundImage: "url('/mehendi-pattern.png')",
          backgroundSize: "260px",
          backgroundRepeat: "repeat",
          opacity: 0.13,
          pointerEvents: "none",
          mixBlendMode: "soft-light",
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="xl">
        <Box textAlign="center" mb={5}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#fde2bf" }}>
            Appearances & Judging
          </Typography>
          <Typography
            sx={{
              mt: 1,
              maxWidth: 700,
              mx: "auto",
              color: "rgba(255,237,213,0.85)",
            }}
          >
            A showcase of prestigious events where the artist served as a judge
            or mentor.
          </Typography>
        </Box>

        <Grid
          container
          spacing={3}
          justifyContent="center"
          alignItems="stretch"
        >
          {data.map((it, idx) => (
            // center each item so the card width control works on xs
            <Grid
              item
              key={idx}
              xs={12}
              sm="auto"
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card
                onClick={() => setOpenIndex(idx)}
                sx={{
                  width: { xs: "92%", sm: 290 }, // fluid on mobile, fixed on >=sm
                  height: { xs: "auto", sm: 380 }, // no fixed height on mobile
                  borderRadius: 3,
                  cursor: "pointer",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  background: "linear-gradient(90deg, #2e100b, #180a06)",
                  border: "1px solid rgba(248,205,151,0.3)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.55)",
                  },
                }}
              >
                {/* responsive image block:
                    - on mobile: height auto + objectFit contain => full image visible
                    - on sm and up: fixed height + cover for consistent card shape */}
                <CardMedia
                  component="img"
                  image={it.src}
                  alt={it.title}
                  sx={{
                    width: "100%",
                    height: { xs: "auto", sm: 220 }, // no fixed height on xs
                    objectFit: { xs: "contain", sm: "cover" }, // contain on mobile so not cropped
                    backgroundColor: "#020617",
                    display: "block",
                  }}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#fff7ed" }}
                  >
                    {it.title}
                  </Typography>
                  <Typography sx={{ color: "rgba(255,237,213,0.9)", mt: 0.5 }}>
                    {it.subtitle}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {openIndex !== null && (
          <Box
            sx={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.7)",
              zIndex: 1700,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 2,
            }}
            onClick={() => setOpenIndex(null)}
          >
            <Box
              sx={{
                position: "relative",
                maxWidth: "80%",
                width: "100%",
                bgcolor: "#0b0a0a",
                borderRadius: 2,
                p: 2,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <IconButton
                onClick={() => setOpenIndex(null)}
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  color: "white",
                  bgcolor: "rgba(0,0,0,0.4)",
                }}
              >
                <CloseIcon />
              </IconButton>

              <Box
                component="img"
                src={data[openIndex].src}
                alt={data[openIndex].title}
                sx={{
                  width: "100%",
                  height: { xs: "60vh", md: "70vh" },
                  objectFit: "contain",
                  backgroundColor: "#000",
                }}
              />

              <Typography mt={2} color="#fde2bf" fontWeight={700}>
                {data[openIndex].title}
              </Typography>
              <Typography color="rgba(255,237,213,0.9)">
                {data[openIndex].subtitle}
              </Typography>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
