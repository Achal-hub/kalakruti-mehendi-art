import { useState, useEffect } from "react";
import "./achievements.scss";

const carouselImages = [
  "/ach1.jpeg",
  "/ach2.jpeg",
  "/ach3.jpeg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768297601/Untitled-24_copyjj_avndfk.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768298589/Untitled-24_copy_kxqot0-removebg-preview_d8qo5a.png",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765203229/HARS9425_copy_rjzqrv.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768298587/Untitled-24_copyll_zafhrz-removebg-preview_onkedq.png",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768298446/Untitled-24_copygggg_hbfauh-removebg-preview_wjejtz.png",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765203219/HARS9446_copy_gpmyx0.jpg",
"https://res.cloudinary.com/dqxcpljzj/image/upload/v1768298586/HARS9452_copy_mvfhk0-removebg-preview_geshfz.png",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765203209/HARS9455_copy_ndirzp.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768299655/HARS9453_copy_uguz47-removebg-preview_kmwdvs.png"
];

const Achievements = () => {
  const [index, setIndex] = useState(0);

  // ✅ AUTO SLIDESHOW
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
  };

  return (
    <section className="achievements">
      <div className="achievementsWrapper">
        {/* PAGE HEADING */}
        <header className="achievementsHeader">
          <p className="achievementsTag">ACHIEVEMENTS</p>
          <hr className="pb-2! text-amber-300!" />
          <h1 className="achievementsTitle">Our Mentor & Student Success</h1>
          <p className="achievementsSubtitle">
            Meet the mentor behind Kalakruti Mehendi Art and see some of the
            work, results and moments we are proud of.
          </p>
        </header>

        {/* TWO-COLUMN CONTENT */}
        <div className="achievementsGrid !p-2">
          {/* LEFT SIDE — MENTOR INFO */}
          <div className="mentorSection">
            <img
              src="https://res.cloudinary.com/dqxcpljzj/image/upload/v1765202600/founder_ejdxa8.jpg"
              alt="Mentor"
              className="mentorImage"
            />

            <h2 className="mentorName">Mansi Mehta</h2>
            <p className="mentorRole">Founder & Lead Mentor</p>

            <p className="mentorDesc">
              With over 5+ years of experience in professional bridal and
              traditional Mehendi, our mentor has trained more than 2500+
              students and helped many start their own career.
            </p>

            <ul className="mentorStats">
              <li>
                <b>5+ Years</b> Experience
              </li>
              <li>
                <b>2500+</b> Students Trained
              </li>
              <li>
                <b>1500+</b> Bridal Designs
              </li>
            </ul>
          </div>

          {/* RIGHT SIDE — IMAGE CAROUSEL */}
          <div className="carouselSection">
            <div className="carousel">
              <button
                className="navBtn left bg-transparent!"
                onClick={prevSlide}
              >
                ❮
              </button>

              <img
                src={carouselImages[index]}
                alt="Achievement"
                className="carouselImage"
              />

              <button
                className="navBtn right bg-transparent!"
                onClick={nextSlide}
              >
                ❯
              </button>
            </div>

            <div className="dots">
              {carouselImages.map((_, i) => (
                <span
                  key={i}
                  className={i === index ? "dot active" : "dot"}
                  onClick={() => setIndex(i)}
                ></span>
              ))}
            </div>
          </div>
        </div>
        <div className="sectionDivider"></div>

        {/* AWARDS SECTION */}
        <div className="awardsSection !p-2">
          <h2 className="awardsTitle">Awards & Recognition</h2>

          <p className="awardsSubtitle">
            Honoring the milestones and recognitions received for excellence in
            Mehendi artistry and mentorship.
          </p>

          <div className="awardsGrid">
            {[
              {
                title: "Genius Indian Achiever Award",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765655173/awards/WhatsApp_Image_2025-12-13_at_12.08.49_AM_1_qhs3up.jpg",
              },
              {
                title: "World Records India",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765655173/awards/WhatsApp_Image_2025-12-13_at_12.08.49_AM_wzylv0.jpg",
              },
              {
                title: "Carnival Magazine",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653889/awards/WhatsApp_Image_2025-12-13_at_12.08.52_AM_o53itg.jpg",
              },
              {
                title: "Women Excellence Award",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653889/awards/WhatsApp_Image_2025-12-13_at_12.08.52_AM_2_sxwr0v.jpg",
              },
              {
                title: "Women Excellence Award",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1768247770/awards/WhatsApp_Image_2025-12-13_at_12.08.53_AM_od7rsx.jpg",
              },
              {
                title: "Award of Excellence",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653889/awards/WhatsApp_Image_2025-12-13_at_12.08.54_AM_wlfntf.jpg",
              },
              {
                title: "Carnival Magazine",
                image:
                  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653889/awards/WhatsApp_Image_2025-12-13_at_12.08.52_AM_1_g6xaba.jpg",
              },
              // {
              //   title: "Award of Excellence",
              //   image:
              //     "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653890/awards/WhatsApp_Image_2025-12-13_at_12.08.53_AM_2_mumbf1.jpg",
              // },
              // {
              //   title: "Award of Excellence",
              //   image:
              //     "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765653890/awards/WhatsApp_Image_2025-12-13_at_12.08.53_AM_1_x4wp3o.jpg",
              // },
            ].map((award, i) => (
              <div className="awardCard" key={i}>
                <div className="awardImageWrapper">
                  <img src={award.image} alt={award.title} />
                </div>
                <p className="awardName">{award.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
