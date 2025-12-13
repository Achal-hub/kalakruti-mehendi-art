// src/components/products/Products.jsx
import "./products.scss";
import {
  Card,
  CardActions,
  CardMedia,
  CardContent,
  Button,
  Typography,
} from "@mui/material";

const PRODUCTS = [
  {
    id: 1,
    name: "Stocking Socks (Ankle Length)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275612/mehendi/07_lt8omy.png",
    description:
      "Comfortable ankle-length stocking socks for practice sessions.",
    price: "₹50/- Per Pair",
  },
  {
    id: 2,
    name: "Professional Bridal Mehendi Oil (500ml)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/11_e9pxmm.png",
    description: "Premium oil for smoother cone flow and richer stains.",
    price: "₹750/-",
  },
  {
    id: 3,
    name: "Crystal Clear Cellotape",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/06_ifq0s1.png",
    description: "High-quality cellotape for clean and secure wrapping.",
    price: "₹50/- Per Piece",
  },
  {
    id: 4,
    name: "Portable Tape Dispenser",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275611/mehendi/03_exmind.png",
    description: "Compact dispenser for fast, one-handed taping.",
    desc2: "Get 3 Pair Stocking Socks Free",
    price: "₹250/- Per Piece",
  },
  {
    id: 5,
    name: "Transparent Cellophane Sheet",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/05_frlqsj.png",
    description: "Durable sheets for protecting finished designs.",
    desc2: "Get 3 Pair Stocking Socks Free",

    price: "₹150/- Per Packet",
  },
  {
    id: 6,
    name: "Hand Support Pillow",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/02_kvi6i0.png",
    description: "Soft ergonomic pillow for steady hand support.",
    desc2: "Get 1 Acrylic Hand Free",

    price: "₹400/- Per Piece",
  },
  {
    id: 7,
    name: "Silicon Spatula (Big Size)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/04_elbgwg.png",
    description: "Flexible spatula for mixing and scraping paste cleanly.",
    desc2: "Get 3 Pair Stocking Socks Free",

    price: "₹130/- Per Piece",
  },
  {
    id: 8,
    name: "Bridal Mehendi Powder (500gm)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/10_brwx77.png",
    description: "Finest bridal-grade henna powder for deep, lasting color.",
    desc2: "Get 2 Pair Stocking Socks Free",

    price: "₹180/-",
  },
  {
    id: 9,
    name: "Piping Bag",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/08_xhf4ja.png",
    description: "Strong piping bags for precision work and consistency.",
    desc2: "Get 3 Pair Stocking Socks Free",

    price: "₹120/- Per Packet",
  },
  {
    id: 10,
    name: "Acrylic Hand (Elbow Length)",
    image:
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765275610/mehendi/09_idtebf.png",
    description: "Practice acrylic hand for training long-arm designs.",
    desc2: "Get 3 Pair Stocking Socks Free",

    price: "₹150/- Per Piece",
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
                  background: "transparent",
                  border: "none",
                  overflow: "hidden",
                }}
              >
                {/* TOP: HERO IMAGE */}
                <div className="image-wrap">
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.name}
                    className="product-image-large"
                  />
                </div>

                {/* BOTTOM: INFO BOX */}
                <CardContent className="productContent">
                  <Typography  className="cardTitle">
                    {item.name}
                  </Typography>

                  <Typography className="cardDesc">
                    {item.description}
                  </Typography>
                  <Typography className="text-lg text-green-400">
                    {item.desc2}
                  </Typography>

                  <Typography className="cardPrice">{item.price}</Typography>
                  <div className="priceWrapper">
                    <CardActions className="image-card-footer-actions">
                      <Button
                        variant="contained"
                        onClick={() => handleOrder(item.name)}
                        className="placeOrderBtn"
                      >
                        Place Order
                      </Button>
                    </CardActions>
                  </div>
                  <div className="flex justify-center">
                    <Typography className="text-lg text-orange-400">
                      Shipping Charge Extra
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </section>
  );
};

export default Products;
