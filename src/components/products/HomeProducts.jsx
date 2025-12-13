// src/components/homeProducts/HomeProducts.jsx
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import "./homeProducts.scss";

const sampleProducts = [
  {
    id: 1,
    title: "Stocking Socks (Ankle Length)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275612/mehendi/07_lt8omy.png",
    description:
      "Comfortable ankle-length stocking socks for practice sessions.",
    price: "₹50",
  },
  {
    id: 2,
    title: "Professional Bridal Mehendi Oil",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/11_e9pxmm.png",
    description: "Premium oil for smoother cone flow and richer stains.",
    price: "₹750",
  },
  {
    id: 3,
    title: "Crystal Clear Cellotape",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/06_ifq0s1.png",
    description: "High-quality cellotape for clean and secure wrapping.",
    price: "₹50",
  },
];

const whatsappNumber = "919638151818";

export default function HomeProducts() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);

  useEffect(() => {
    const t = setInterval(
      () => setActive((i) => (i + 1) % sampleProducts.length),
      6000
    );
    return () => clearInterval(t);
  }, []);

  const openQuick = (p) => {
    setQuickProduct(p);
    setOpen(true);
  };
  const closeQuick = () => {
    setOpen(false);
    setQuickProduct(null);
  };
  const buyNow = (p) =>
    window.open(
      `https://wa.me/${whatsappNumber}?text=I want to buy: ${encodeURIComponent(
        p.title
      )}`,
      "_blank"
    );

  return (
    <section className="splitProducts">
      <div className="pageMainTitleBlock">
        <h2 className="pageMainTitle">Explore Products</h2>
        <p className="subHeading">Certified Products</p>
        <p className="subHeadingSmall">
          Hand-picked quality essentials trusted by professionals & learners
        </p>
      </div>

      <div className="splitContainer">
        <div className="leftPane">
          <div className="leftImageWrap">
            <img
              src={sampleProducts[active].image}
              alt={sampleProducts[active].title}
            />
            <div className="leftOverlay">
              <div className="badge">{sampleProducts[active].price}</div>
              <Typography className="leftTitle">
                {sampleProducts[active].title}
              </Typography>
              <Typography className="leftDesc">
                {sampleProducts[active].description}
              </Typography>

              <div className="leftActions">
                <Button
                  className="buyBtn"
                  onClick={() => buyNow(sampleProducts[active])}
                >
                  Buy on WhatsApp
                </Button>
                <Button
                  className="detailsBtn"
                  onClick={() => openQuick(sampleProducts[active])}
                >
                  Quick view
                </Button>
              </div>
            </div>
          </div>

          <div className="leftThumbs">
            {sampleProducts.map((p, i) => (
              <button
                key={p.id}
                className={`thumbBtn ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={`Show ${p.title}`}
              >
                <img src={p.image} alt={p.title} />
              </button>
            ))}
          </div>
        </div>

        <div className="rightPane">
          <div className="rightHeader">
            {/* <div>
              <Typography className="sectionTitle">Explore Products</Typography>
              <Typography className="sectionSub">
                Tap any item for quick details
              </Typography>
            </div> */}

            {/* Primary CTA placed top-right where users expect a "view all" */}
            {/* <div className="headerCta">
              <Link to="/products">
                <button className="viewMorePrimary">View All Products</button>
              </Link>
            </div> */}
          </div>

          <div className="stackList">
            {sampleProducts.map((p) => (
              <Card
                key={p.id}
                className="stackCard"
                onClick={() => openQuick(p)}
                elevation={3}
              >
                <CardMedia
                  component="img"
                  image={p.image}
                  alt={p.title}
                  className="stackImage"
                />
                <CardContent className="stackContent">
                  <div className="stackTop">
                    <Typography className="stackTitle">{p.title}</Typography>
                    <div className="priceSmall">{p.price}</div>
                  </div>
                  <Typography className="stackDesc">{p.description}</Typography>

                  <div className="stackActions">
                    <button
                      className="miniWhats"
                      onClick={(e) => {
                        e.stopPropagation();
                        buyNow(p);
                      }}
                    >
                      WhatsApp
                    </button>
                    <button
                      className="miniQuick"
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuick(p);
                      }}
                    >
                      Quick view
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary CTA — centered and visible on mobile */}
      <div className="centerCta">
        <Link to="/products">
          <button className="viewMoreSecondary">View More Products</button>
        </Link>
      </div>

      {/* QUICK VIEW DIALOG */}
      <Dialog open={open} onClose={closeQuick} maxWidth="sm" fullWidth>
        <DialogTitle>
          {quickProduct?.title}
          <IconButton
            aria-label="close"
            onClick={closeQuick}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <div className="quickViewWrap">
            <img src={quickProduct?.image} alt={quickProduct?.title} />
            <div className="quickRight">
              <Typography variant="subtitle1" className="qPrice">
                {quickProduct?.price}
              </Typography>
              <Typography paragraph>
                {quickProduct?.details || quickProduct?.description}
              </Typography>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeQuick}>Close</Button>
          <Button
            variant="contained"
            onClick={() => {
              buyNow(quickProduct);
              closeQuick();
            }}
          >
            Buy on WhatsApp
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
