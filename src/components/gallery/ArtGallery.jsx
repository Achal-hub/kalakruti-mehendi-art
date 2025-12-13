import "./artGallery.scss";

const Gallery = () => {
  const images = [
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519434/artGallery/WhatsApp_Image_2025-12-10_at_7.23.05_PM_1_b2rwk6.jpg",
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.04_PM_kdkozf.jpg",
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.11_PM_zsiclk.jpg",
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.01_PM_k6m4jq.jpg",
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519434/artGallery/WhatsApp_Image_2025-12-10_at_7.23.06_PM_vz6rqj.jpg",
    "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.03_PM_1_yq82ji.jpg",
  ];
  return (
    <section>
      <div className="gallerySection">
        <div className="galleryHeader">
          <h1>Art Gallery</h1>
        </div>

        <div className="galleryWrapper">
          {images.map((src, i) => (
            <div className="galleryItem" key={i}>
              <img src={src} alt={`mehendi-${i}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
