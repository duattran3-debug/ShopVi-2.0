import { Link } from 'react-router-dom';

const cards = [
  { src: '/shopvi-look-01.png', alt: 'Áo khoác thể thao phối xanh neon', label: 'Phong cách thể thao' },
  { src: '/shopvi-look-02.png', alt: 'Trang phục công sở hiện đại', label: 'Thời trang công sở' },
  { src: '/shopvi-look-03.png', alt: 'Giày sneaker màu kem', label: 'Sneaker mới' },
  { src: '/shopvi-look-04.png', alt: 'Túi xách da màu đen', label: 'Phụ kiện' },
];

export function HeroFan() {
  return (
    <div className="hero-fan" aria-label="Khám phá phong cách và sản phẩm nổi bật">
      {cards.map((card, index) => (
        <Link className={`hero-fan-card hero-fan-card-${index + 1}`} to="/products" key={card.src} aria-label={`Khám phá ${card.label}`}>
          <span className="hero-fan-surface">
            <img src={card.src} alt={card.alt} />
            <span className="hero-fan-label">{card.label} <b aria-hidden="true">↗</b></span>
          </span>
        </Link>
      ))}
      <div className="hero-fan-index" aria-hidden="true"><strong>04</strong><span>GÓC NHÌN<br/>SHOPVI</span></div>
    </div>
  );
}
