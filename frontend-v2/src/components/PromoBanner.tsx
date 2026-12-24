import { Link } from 'react-router-dom';

export function PromoBanner() {
  return (
    <section className="promo-banner mb-5" aria-label="Ưu đãi mua sắm ShopVi">
      <div className="promo-copy">
        <span className="promo-kicker">ĐẶC QUYỀN SHOPVI · ƯU ĐÃI MỚI</span>
        <h2>ĐỔI GU<br /><em>GIẢM 10%</em></h2>
        <p>Chọn món bạn thích, ShopVi dành tặng ưu đãi cho đơn đầu tiên.</p>
        <div className="promo-code"><span>MÃ ƯU ĐÃI</span><strong>WELCOME10</strong></div>
        <Link className="promo-cta" to="/products">KHÁM PHÁ SẢN PHẨM <span aria-hidden="true">↗</span></Link>
        <small>Giảm 10%, tối đa 50.000₫ · Đơn từ 100.000₫</small>
      </div>
      <div className="promo-visual" aria-hidden="true">
        <div className="promo-main-image"><img src="/shopvi-cover.png" alt="" /></div>
        <div className="promo-float promo-float-style"><img src="/shopvi-look-02.png" alt="" /><span>STYLE / 02</span></div>
        <div className="promo-float promo-float-shoe"><img src="/shopvi-look-03.png" alt="" /><span>SNEAKER / NEW</span></div>
        <div className="promo-float promo-float-bag"><img src="/shopvi-look-04.png" alt="" /><span>DETAILS / 04</span></div>
        <div className="promo-stamp">STYLE<br /><b>01</b></div>
      </div>
    </section>
  );
}


