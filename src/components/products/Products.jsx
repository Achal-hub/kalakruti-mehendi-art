import "./products.scss";

const PRODUCTS = [ { id: 1, name: "Stocking Socks (Ankle Length)", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768316519/mehendi/07_lt8omy-removebg-preview_a7ms0f.png", description: "Comfortable ankle-length stocking socks for practice sessions.", price: "₹50/- Per Pair", },
   { id: 2, name: "Professional Bridal Mehendi Oil (500ml)", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768316553/mehendi/11_e9pxmm-removebg-preview_a6sbly.png", description: "Premium oil for smoother cone flow and richer stains.", price: "₹750/-", },
    { id: 3, name: "Crystal Clear Cellotape", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244396/mehendi/03_u7gnd7.png", description: "High-quality cellotape for clean and secure wrapping.", price: "₹50/- Per Piece", },
     { id: 4, name: "Portable Tape Dispenser", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244673/mehendi/06_bw4icy.png", description: "Compact dispenser for fast, one-handed taping.", desc2: "Get 3 Pair Stocking Socks Free", price: "₹250/- Per Piece", },
      { id: 5, name: "Transparent Cellophane Sheet", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244519/mehendi/04_sgcxdn.png", description: "Durable sheets for protecting finished designs.", desc2: "Get 3 Pair Stocking Socks Free", price: "₹150/- Per Packet", },
       { id: 6, name: "Hand Support Pillow", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244729/mehendi/07_djdzay.png", description: "Soft ergonomic pillow for steady hand support.", desc2: "Get 1 Acrylic Hand Free", price: "₹400/- Per Piece", },
        { id: 7, name: "Silicon Spatula (Big Size)", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244595/mehendi/05_x8mwxb.png", description: "Flexible spatula for mixing and scraping paste cleanly.", desc2: "Get 3 Pair Stocking Socks Free", price: "₹130/- Per Piece", },
         { id: 8, name: "Bridal Mehendi Powder (500gm)", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244792/mehendi/08_hxqisk.png", description: "Finest bridal-grade henna powder for deep, lasting color.", desc2: "Get 2 Pair Stocking Socks Free", price: "₹180/-", },
          { id: 9, name: "Piping Bag", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244314/mehendi/02_nzfbkh.png", description: "Strong piping bags for precision work and consistency.", desc2: "Get 3 Pair Stocking Socks Free", price: "₹120/- Per Packet", },
           { id: 10, name: "Acrylic Hand (Elbow Length)", image: "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768244203/mehendi/01_cibxxz.png", description: "Practice acrylic hand for training long-arm designs.", desc2: "Get 3 Pair Stocking Socks Free", price: "₹150/- Per Piece", }, ];

const Products = () => {
  const phoneNumber = "919638151818";

  const handleOrder = (productName) => {
    const message = encodeURIComponent(
      `Hello, I want to place an order for "${productName}".`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="products-page">
      <div className="products-container">
        {/* HEADER */}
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


        {/* GRID */}
        <div className="products-grid">
          {PRODUCTS.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="product-info">
                <h3>{item.name}</h3>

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

                <div className="shipping-note">
                  Shipping charges extra
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
