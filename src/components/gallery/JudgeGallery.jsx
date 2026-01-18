// JudgeGallery.jsx
import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const SAMPLE = [
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768676978/judge/Screenshot_2026-01-18_at_12.33.50_AM_dokxxd.png",
    title: "Judge for national level mehendi competition by Crystal Beauty Event",
    subtitle: "Vadodara, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768677118/judge/Screenshot_2026-01-18_at_12.34.46_AM_ivtvph.png",
    title:
      "Judge for national level mehendi competition by Beauty World Association India",
    subtitle: "Surat, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768676979/judge/Screenshot_2026-01-18_at_12.36.07_AM_vne2sv.png",
    title:
      "Chief Guest for national level mehendi competition by Crystal Beauty Event",
    subtitle: "Surat, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768677778/judge/WhatsApp_Image_2026-01-17_at_6.29.26_PM_1_qr0kac.jpg",
    title:
      "Judge for inter-college mehendi competition at KBS Commerce & Nataraj Science College",
    subtitle: "Vapi, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768677777/judge/WhatsApp_Image_2026-01-17_at_6.29.27_PM_hjz6ro.jpg",
    title: "Judge for mehendi competition by JCI Rotary 2025",
    subtitle: "Vapi, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768677779/judge/WhatsApp_Image_2026-01-17_at_6.29.26_PM_2_mvdnb0.jpg",
    title: "Chief Guest of Talent Show by Crystal Beauty Event",
    subtitle: "Vadodara, Gujarat",
  },
  {
    src: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768677779/judge/WhatsApp_Image_2026-01-17_at_6.29.26_PM_3_ii3feu.jpg",
    title:
      "Judge for national level mehendi competition by Aakar Beauty Salon Expo 2025",
    subtitle: "Surat, Gujarat",
  },
];


export default function JudgeGallery({ items }) {
  const data = Array.isArray(items) && items.length ? items : SAMPLE;
  const [open, setOpen] = useState(null);

  return (
    <Box
      sx={{
        backgroundColor: "#1b0f0c",
        backgroundImage: `
          radial-gradient(circle at top, rgba(245,200,150,0.28), transparent 55%),
          radial-gradient(circle at bottom, rgba(120,53,15,0.7), #1b0f0c 60%)
        `,
        color: "white",
        py: { xs: 4, md: 8 },
        position: "relative",
        "&::before": {
          content: '""',
          position: "fixed",
          inset: 0,
          backgroundImage: "url('/mehendi-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "260px",
          opacity: 0.12,
          pointerEvents: "none",
          mixBlendMode: "soft-light",
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="lg">
      {/* Header */}
<Box textAlign="center" mb={{ xs: 6, md: 8 }}>
  {/* Accent line */}
  <Typography
    sx={{
      fontSize: 13,
      letterSpacing: 3,
      textTransform: "uppercase",
      color: "rgba(248,205,151,0.9)",
      mb: 1,
    }}
  >
    Official Engagements
  </Typography>

  {/* Main Title */}
  <Typography
    sx={{
      fontSize: { xs: 28, md: 36 },
      fontWeight: 800,
      color: "#fde2bf",
      lineHeight: 1.15,
    }}
  >
    Appearances & Judging
  </Typography>

  {/* Decorative divider */}
  <Box
    sx={{
      width: 64,
      height: 2,
      background:
        "linear-gradient(to right, transparent, #fbbf77, transparent)",
      mx: "auto",
      my: 2,
    }}
  />

  {/* Subtitle */}
  <Typography
    sx={{
      fontSize: 14,
      maxWidth: 640,
      mx: "auto",
      color: "rgba(255,237,213,0.75)",
      lineHeight: 1.6,
    }}
  >
    A curated record of prestigious events where the artist served as a judge
    or chief guest.
  </Typography>
</Box>


        {/* Editorial Rows */}
        {data.map((item, idx) => {
          const reverse = idx % 2 !== 0;
          return (
            <Box
              key={idx}
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column",
                  md: reverse ? "row-reverse" : "row",
                },
                gap: 4,
                mb: { xs: 6, md: 8 },
                alignItems: "center",
              }}
            >
              {/* Image */}
              <Box
                onClick={() => setOpen(item)}
                sx={{
                  flex: 1,
                  backgroundColor: "#020617",
                  p: 2,
                  borderRadius: 2,
                  cursor: "pointer",
                  border: "1px solid rgba(248,205,151,0.3)",
                }}
              >
                <Box
                  component="img"
                  src={item.src}
                  alt={item.title}
                  sx={{
                    width: "100%",
                    maxHeight: 420,
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Box>

              {/* Text */}
              <Box
                sx={{
                  flex: 1,
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#fff7ed",
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 14,
                    color: "rgba(255,237,213,0.85)",
                  }}
                >
                  {item.subtitle}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Container>

      {/* Lightbox */}
      {open && (
        <Box
          onClick={() => setOpen(null)}
          sx={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            zIndex: 2000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              position: "relative",
              maxWidth: "90%",
              maxHeight: "90%",
              backgroundColor: "#000",
              p: 2,
              borderRadius: 2,
            }}
          >
            <IconButton
              onClick={() => setOpen(null)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                color: "white",
              }}
            >
              <CloseIcon />
            </IconButton>

            <Box
              component="img"
              src={open.src}
              alt={open.title}
              sx={{
                width: "100%",
                height: "80vh",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}
