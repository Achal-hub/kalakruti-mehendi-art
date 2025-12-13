// src/components/Gallery.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Container,
  useTheme,
  useMediaQuery,
  Stack,
} from "@mui/material";
import { ArrowBackIosNew, ArrowForwardIos } from "@mui/icons-material";

const politicians = [
  {
    id: 1,
    name: "Smt. Sangita Patil",
    position: "MLA",
    ministry: "Limbayat VidhanSabha BJP Surat, Gujarat",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179830/products/c7_pj0pkc.jpg",
  },
  {
    id: 2,
    name: "Shri. Bharatbhai K. Patel",
    position: "MLA (BJP)",
    ministry: "Valsad, Gujarat",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179830/products/c6_sf1t14.jpg",
  },
  {
    id: 3,
    name: "Shri. C.R. Patil",
    position: "President of BJP, Gujarat",
    ministry: "MP-Navsari Loksabha",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179829/products/c5_upefcj.jpg",
  },
  {
    id: 4,
    name: "Smt. Sonalben T. Solanki",
    position: "Chairperson of Children wef. Comm.",
    ministry: "Ex. Leader of Rulling Party, Valsad Nagarpalika",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179829/products/c4_nwbhlo.jpg",
  },
  {
    id: 5,
    name: "Shri. Lalu Bhai Patel",
    position: "MP",
    ministry: "Lok Sabha Daman & Diu (U.T)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179829/products/c3_px9wc5.jpg",
  },
  {
    id: 6,
    name: "Simran Ahuja",
    position: "Miss india",
    ministry: "2013",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765183823/products/c11_pzn3jk.jpg",
  },
  {
    id: 7,
    name: "Shri. Kanubhai Desai",
    position: "Cabinet Minister",
    ministry: "Finance, Energy & Petrochemicals, Gujarat MLA-Pardi (BJP)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179828/products/c10_fzxkfe.jpg",
  },
  {
    id: 8,
    name: "Shri. Ramanlal Patkar",
    position: "MLA Umbergaon (BJP)",
    ministry: "Minister of State for Forest & Tribal Dev. (Gujarat)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179828/products/c2_sbzwan.jpg",
  },
  {
    id: 9,
    name: "Shri. Chhotubhai E Patil",
    position: "Member Passanger Amenities Committee",
    ministry: "Ministry of Railway - BJP (Gujarat)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179827/products/c8_omhylj.jpg",
  },
  {
    id: 10,
    name: "Shri. Harsh Sanghavi",
    position: "Minister of State - Home, Industries, Culture",
    ministry: "MLA Surat-Majura - BJP (Gujarat)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765179827/products/c9_qmn4rg.jpg",
  },
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const isMedium = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const total = politicians.length;
  const visibleCards = isSmall ? 1 : isMedium ? 2 : 3;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Auto slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(interval);
  }, [total]);

  // Indices of cards visible in current window
  const getVisibleIndices = () => {
    const indices = [];
    for (let offset = 0; offset < visibleCards; offset++) {
      indices.push((currentIndex + offset) % total);
    }
    return indices;
  };

  // Center card popped in visible window
  const getCardStyle = (localIndex) => {
    let centerIndex;
    if (visibleCards === 1) centerIndex = 0;
    else if (visibleCards === 2)
      centerIndex = 0; // highlight first in 2-card view
    else centerIndex = 1; // middle when 3 visible

    const isCenter = localIndex === centerIndex;

    return {
      transform: isCenter ? "scale(1.05) translateY(-4px)" : "scale(0.9)",
      opacity: isCenter ? 1 : 0.85,
      zIndex: isCenter ? 3 : 2,
      boxShadow: isCenter
        ? "0 18px 45px rgba(0,0,0,0.55)"
        : "0 10px 26px rgba(0,0,0,0.35)",
      transition:
        "transform 0.35s ease, opacity 0.35s ease, box-shadow 0.35s ease",
    };
  };

  const visibleIndices = getVisibleIndices();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: { xs: 3, md: 4 },
        px: { xs: 2, md: 4 },

        // 🔥 MEHENDI THEME BACKGROUND
        position: "relative",
        backgroundColor: "#1b0f0c",
        backgroundImage: `
          radial-gradient(circle at top, rgba(245, 200, 150, 0.28) 0, transparent 50%),
          radial-gradient(circle at bottom, rgba(120, 53, 15, 0.7) 0, #1b0f0c 60%)
        `,
        color: "white",
        display: "flex",
        alignItems: "center",
        zIndex: 0,

        // Optional subtle mehendi pattern overlay (put mehendi-pattern.png in /public)
        "&::before": {
          content: '""',
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: "url('/mehendi-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "260px 260px",
          opacity: 0.13,
          mixBlendMode: "soft-light",
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 3, md: 4 },
          }}
        >
          {/* <Typography
            variant="overline"
            sx={{
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#fbbf77", // warm mehendi-gold
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Mehendi Art Academy
          </Typography> */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mt: 1,
              mb: 1,
              color: "#fbbf77;",
            }}
          >
            Leaders Who Encouraged Us
          </Typography>
          <Typography
            variant="body2"
            sx={{
              maxWidth: 520,
              mx: "auto",
              color: "rgba(255, 237, 213, 0.8)",
            }}
          >
            A glimpse of respected leaders and dignitaries who have graced our
            Mehendi Art classes and encouraged our journey in traditional art.
          </Typography>
        </Box>

        {/* Carousel */}
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Left Arrow */}
          <IconButton
            onClick={handlePrev}
            sx={{
              position: "absolute",
              left: { xs: 4, md: 0 },
              zIndex: 5,
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(67, 20, 7, 0.85)",
              border: "1px solid rgba(248, 205, 151, 0.5)",
              "&:hover": {
                backgroundColor: "rgba(180, 83, 9, 0.95)",
              },
            }}
          >
            <ArrowBackIosNew fontSize="small" />
          </IconButton>

          {/* Cards Row */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: { xs: 2, md: 3 },
              width: "100%",
              maxWidth: 1300,
              py: { xs: 2, md: 3 },
              overflow: "hidden",
            }}
          >
            {visibleIndices.map((globalIndex, localIndex) => {
              const person = politicians[globalIndex];
              return (
                <Box
                  key={person.id}
                  sx={{
                    flex:
                      visibleCards === 1
                        ? "0 0 90%"
                        : visibleCards === 2
                        ? "0 0 47%"
                        : "0 0 32%",
                    maxWidth:
                      visibleCards === 1
                        ? "90%"
                        : visibleCards === 2
                        ? "47%"
                        : "32%",
                    ...getCardStyle(localIndex),
                  }}
                >
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: isSmall ? "column" : "row", // ✅ vertical on mobile
                      height: isSmall ? "auto" : 280, // ✅ auto height on mobile
                      borderRadius: 4,
                      overflow: "hidden",

                      background:
                        "linear-gradient(to right, rgba(46, 16, 11, 0.95), rgba(24, 10, 6, 0.98))",
                      border: "1px solid rgba(248, 205, 151, 0.4)",
                    }}
                  >
                    {/* Image on the left, wide format */}
                    <CardMedia
                      component="img"
                      image={person.image}
                      alt={person.name}
                      sx={{
                        width: isSmall ? "100%" : "60%", // ✅ full width on mobile
                        height: isSmall ? 240 : "100%", // ✅ enough height for full image
                        objectFit: "contain", // ✅ THIS is the real fix
                        backgroundColor: "#020617", // ✅ fills empty space cleanly
                      }}
                    />

                    {/* Text on the right */}
                    <CardContent
                      sx={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        p: 2,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mb: 0.5,
                          fontSize: 16,
                          color: "#fff7ed",
                        }}
                      >
                        {person.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#fed7aa", // soft golden
                          fontWeight: 500,
                          mb: 0.5,
                        }}
                      >
                        {person.position}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(255, 237, 213, 0.9)",
                          fontSize: 16,
                        }}
                      >
                        {person.ministry}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              );
            })}
          </Box>

          {/* Right Arrow */}
          <IconButton
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: { xs: 4, md: 0 },
              zIndex: 5,
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(67, 20, 7, 0.85)",
              border: "1px solid rgba(248, 205, 151, 0.5)",
              "&:hover": {
                backgroundColor: "rgba(180, 83, 9, 0.95)",
              },
            }}
          >
            <ArrowForwardIos fontSize="small" />
          </IconButton>
        </Box>

        {/* Dots Indicator */}
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={1}
          sx={{ mt: 2 }}
        >
          {politicians.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <Box
                key={index}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: isActive ? 18 : 8,
                  height: 8,
                  borderRadius: 999,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  backgroundColor: isActive
                    ? "#f97316" // active dot – mehendi orange
                    : "rgba(248, 205, 151, 0.5)",
                }}
              />
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
};

export default Gallery;
