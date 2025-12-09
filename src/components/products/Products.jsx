// src/components/products/Products.jsx
import "./products.scss";
import { Card, CardActions, CardMedia, Button } from "@mui/material";

const PRODUCTS = [
  {
    id: 1,
    name: "Stocking Socks (Ankle Length)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275612/mehendi/07_lt8omy.png",
  },
  {
    id: 2,
    name: "Professional Bridal Mehendi Oil",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/11_e9pxmm.png",
  },
  {
    id: 3,
    name: "Crystal Clear Cellotape",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/06_ifq0s1.png",
  },
  {
    id: 4,
    name: "Portable Tape Dispenser",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/03_exmind.png",
  },
  {
    id: 5,
    name: "Transparent Cellophane Sheet",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/05_frlqsj.png",
  },
  {
    id: 6,
    name: "Hand Support Pillow",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/02_kvi6i0.png",
  },
  {
    id: 7,
    name: "Silicon Spatula (Big Size)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/04_elbgwg.png",
  },
  {
    id: 8,
    name: "Bridal Mehendi Powder",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/10_brwx77.png",
  },
  {
    id: 9,
    name: "Piping Bag",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/08_xhf4ja.png",
  },
  {
    id: 10,
    name: "Acrylic Hand (Elbow Length)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/09_idtebf.png",
  },
];

const Products = () => {
  const phoneNumber = "919638151818";

  const handleOrder = (productName) => {
    const message = encodeURIComponent(
      `Hello, I want to place an order for "${productName}". Please share details.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section>
      <main className="products-page">
        <div className="products-inner">
          <div className="products-header">
            <h1>Our Mehendi Products</h1>
            <p>
              Browse our premium mehendi collection. Tap any product to place
              your order instantly.
            </p>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((item) => (
              <Card
                key={item.id}
                className="product-card image-only"
                elevation={10}
                sx={{
                  borderRadius: 3,
                  background: "#020617",
                  border: "1px solid rgba(34,197,94,0.45)",
                  overflow: "hidden",
                }}
              >
                {/* FULL IMAGE */}
                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.name}
                  className="product-image-large"
                />

                {/* BUTTON ONLY */}
                <CardActions className="image-card-footer">
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleOrder(item.name)}
                    sx={{
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      borderRadius: 999,
                      paddingY: 1,
                      boxShadow: "0 10px 26px rgba(0,0,0,0.9)",
                      background:
                        "linear-gradient(to right, #166534, #22c55e, #a3e635)",
                      color: "#022c22",
                      "&:hover": {
                        background:
                          "linear-gradient(to right, #14532d, #16a34a, #84cc16)",
                        boxShadow: "0 14px 32px rgba(0,0,0,0.95)",
                      },
                    }}
                  >
                    Place Order
                  </Button>
                </CardActions>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </section>
  );
};

export default Products;
