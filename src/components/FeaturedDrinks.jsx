import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./FeaturedDrinks.css";

export default function FeaturedDrinks() {
  const drinks = [
    { name: "Vanilla Latte", image: "/images/latte.jpg", desc: "Smooth and creamy with a hint of vanilla." },
    { name: "Hazelnut Mocha", image: "/images/mocha.jpg", desc: "Chocolate and hazelnut bliss in every sip." },
    { name: "Iced Americano", image: "/images/coldbrew.jpg", desc: "Bold, refreshing, and perfectly chilled." },
  ];

  return (
    <section className="featured-section">
      <h2>Featured Drinks</h2>
      <p className="featured-desc">Our customer favorites this season</p>

      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={30}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {drinks.map((drink, index) => (
          <SwiperSlide key={index}>
            <div className="drink-card">
              <img src={drink.image} alt={drink.name} />
              <h3>{drink.name}</h3>
              <p>{drink.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
