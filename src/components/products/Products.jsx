import { useEffect, useState } from "react";
import "./products.scss";

const PRODUCTS = [
  {
    id: 1,
    name: "Bridal Mehendi Powder",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244792/mehendi/08_hxqisk.png",
    ],
    description: "Weight: 500gm | Quality: Body Art | Type: 100% Natural",
    offer: "Get 2 Pair Stocking Socks Free",
    price: "₹200/-",
  },
  {
    id: 2,
    name: "Professional Bridal Mehendi Oil (500ml)",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768316553/mehendi/11_e9pxmm-removebg-preview_a6sbly.png",
    ],
    description: "Quantity: 500ml | Purpose: Smooth cone flow & rich stain",
    price: "₹750/-",
  },
  {
    id: 3,
    name: "Hand Support Pillow",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244729/mehendi/07_djdzay.png",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784570657/mehendi/WhatsApp_Image_2026-07-14_at_4.45.58_PM_1_le9h9u.jpg",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784570656/mehendi/WhatsApp_Image_2026-07-14_at_4.45.58_PM_f3zp7g.jpg",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784570655/mehendi/WhatsApp_Image_2026-07-20_at_11.27.09_PM_qhonxy.jpg",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784570654/mehendi/WhatsApp_Image_2026-07-20_at_11.27.09_PM_1_efhrdl.jpg",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784573920/mehendi/WhatsApp_Image_2026-07-14_at_4.45.58_PM_2_c1mypm.jpg",
    ],
    description: "Weight: 250gm | Size: 12 × 18 inch | Thickness: 60mm",
    offer: "Get 1 Acrylic Hand Free",
    price: "₹450/- Per Piece",
  },
  {
    id: 11,
    name: "Jumbo Hand Support Pillow",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784562066/mehendi/WhatsApp_Image_2026-07-20_at_8.57.31_PM-removebg-preview_oxmpjm.png",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784573361/mehendi/WhatsApp_Image_2026-07-14_at_4.43.09_PM_pqahrd.jpg",
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1784573755/mehendi/WhatsApp_Image_2026-07-14_at_4.43.09_PM_1_tjmby2.jpg",
    ],
    description: "Weight: 400gm | Size: 12 × 18 inch | Thickness: 100mm",
    offer: "Get 1 Acrylic Hand Free",
    price: "₹700/- Per Piece",
  },
  {
    id: 4,
    name: "Transparent Cellophane Sheet",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244519/mehendi/04_sgcxdn.png",
    ],
    description:
      "Weight: 200gm | Size: 6.5 × 5 inch | Thickness: 20 micron | Pcs: 300-350",
    offer: "Get 3 Pair Stocking Socks Free",
    price: "₹200/- Per Packet",
  },
  {
    id: 5,
    name: "Piping Bag",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244314/mehendi/02_nzfbkh.png",
    ],
    description: "Weight: 110gm | Quantity: ~100 pcs | Size: Small",
    offer: "Get 3 Pair Stocking Socks Free",
    price: "₹150/- Per Packet",
  },
  {
    id: 6,
    name: "Stocking Socks (Ankle Length)",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768316519/mehendi/07_lt8omy-removebg-preview_a7ms0f.png",
    ],
    description: "Color: Skin | Length: Ankle",
    price: "₹50/- Per Pair",
  },
  {
    id: 7,
    name: "Silicon Spatula (Big Size)",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244595/mehendi/05_x8mwxb.png",
    ],
    description: "Weight: 65gm | Size: 11 inch",
    offer: "Get 3 Pair Stocking Socks Free",
    price: "₹150/- Per Piece",
  },
  {
    id: 8,
    name: "Acrylic Hand (Elbow Length)",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244203/mehendi/01_cibxxz.png",
    ],
    description: "Weight: 100gm | Length: 17 inch | Thickness: 3mm",
    offer: "Get 3 Pair Stocking Socks Free",
    price: "₹200/- Per Piece",
  },
  {
    id: 9,
    name: "Portable Tape Dispenser",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244673/mehendi/06_bw4icy.png",
    ],
    description: "Weight: 350gm",
    offer: "Get 3 Pair Stocking Socks Free",
    price: "₹250/- Per Piece",
  },
  {
    id: 10,
    name: "Crystal Clear Cellotape",
    image: [
      "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244396/mehendi/03_u7gnd7.png",
    ],
    description: "Type: Crystal Clear | Use: Secure & clean wrapping",
    price: "₹50/- Per Piece",
  },
];

const Products = () => {
  const phoneNumber = "919638151818";

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryTitle, setGalleryTitle] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  const handleOrder = (productName) => {
    const message = encodeURIComponent(
      `Hello, I want to place an order for "${productName}".`,
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const openGallery = (images, title) => {
    setGalleryImages(images);
    setGalleryTitle(title);
    setCurrentImage(0);
    setGalleryOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (!galleryOpen) return;

      if (e.key === "Escape") closeGallery();

      if (e.key === "ArrowRight") nextImage();

      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [galleryOpen, galleryImages]);

  return (
    <>
      <section className="products-page">
        <div className="products-container">
          <header className="products-header">
            <span className="section-tag">Authentic Mehendi Store</span>

            <h1>
              Mehendi Artist <span>Essentials</span>
            </h1>

            <p>
              Hand-picked tools and materials trusted by professional mehendi
              artists across India.
            </p>
          </header>

          <div className="products-grid">
            {PRODUCTS.map((item) => (
              <div key={item.id} className="product-card">
                <div
                  className="product-image"
                  onClick={() => openGallery(item.image, item.name)}
                >
                  <img src={item.image[0]} alt={item.name} />

                  {item.image.length > 1 && (
                    <div className="photo-badge">
                      +{item.image.length - 1} Photos
                    </div>
                  )}
                </div>

                <div className="product-info">
                  <h3>{item.name}</h3>

                  <p className="product-description">{item.description}</p>

                  {item.offer && (
                    <span className="product-offer">{item.offer}</span>
                  )}

                  <div className="product-price">{item.price}</div>

                  <button
                    className="order-btn"
                    onClick={() => handleOrder(item.name)}
                  >
                    Place Order
                  </button>

                  <div className="shipping-note">Shipping Charges Extra</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {galleryOpen && (
        <div className="gallery-overlay" onClick={closeGallery}>
          <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-close" onClick={closeGallery}>
              ✕
            </button>

            <h2>{galleryTitle}</h2>

            {galleryImages.length > 1 && (
              <>
                <button className="gallery-prev" onClick={prevImage}>
                  ❮
                </button>

                <button className="gallery-next" onClick={nextImage}>
                  ❯
                </button>
              </>
            )}

            <div className="gallery-main-image">
              <img src={galleryImages[currentImage]} alt="" />
            </div>

            {galleryImages.length > 1 && (
              <>
                <div className="gallery-dots">
                  {galleryImages.map((_, index) => (
                    <span
                      key={index}
                      className={index === currentImage ? "active" : ""}
                    />
                  ))}
                </div>

                <div className="gallery-thumbnails">
                  {galleryImages.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt=""
                      className={index === currentImage ? "active" : ""}
                      onClick={() => setCurrentImage(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
