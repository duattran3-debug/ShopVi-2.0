import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/api/catalog';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { QueryState } from '@/components/QueryState';
import { qk } from '@/lib/queryKeys';
import { useAuth } from '@/store/auth';
import { useCategories } from './useCategories';

const HOME_FILTERS = { sort: 'newest', limit: 8, page: 1 } as const;
const BUDGET_FILTERS = { sort: 'price_asc', maxPrice: 500_000, inStock: true, limit: 4, page: 1 } as const;

export function HomePage() {
  const role = useAuth((s) => s.user?.role);
  const categories = useCategories();
  const latest = useQuery({ queryKey: qk.products(HOME_FILTERS), queryFn: () => catalogApi.search(HOME_FILTERS) });
  const budget = useQuery({ queryKey: qk.products(BUDGET_FILTERS), queryFn: () => catalogApi.search(BUDGET_FILTERS) });
  const openAssistant = () => window.dispatchEvent(new Event('shopai:open'));

  return (
    <>
      <section className="hero home-hero mb-4">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="hero-pill mb-3"><Icon name="sparkle" size={14} /> Trợ lý mua sắm AI</span>
            <h1 className="mb-3">Mua sắm dễ hơn khi có người hiểu điều bạn cần.</h1>
            <p className="mb-4">Mô tả món đồ, ngân sách hoặc nhu cầu của bạn. ShopVi tìm sản phẩm từ các cửa hàng và gợi ý lựa chọn phù hợp.</p>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <Link to="/products" className="btn btn-light btn-lg">Khám phá sản phẩm</Link>
              {role === 'customer' && <button type="button" onClick={openAssistant} className="btn btn-outline-light btn-lg"><Icon name="sparkle" size={17} /> Hỏi trợ lý AI</button>}
              {!role && <Link to="/login" className="btn btn-outline-light btn-lg">Đăng nhập để tư vấn cùng AI</Link>}
            </div>
            <div className="hero-trust mt-4"><span><Icon name="check" size={15} /> Nhiều cửa hàng</span><span><Icon name="check" size={15} /> Gợi ý theo ngân sách</span><span><Icon name="check" size={15} /> Bạn duyệt trước khi mua</span></div>
          </div>
          <div className="col-lg-5 d-none d-lg-flex justify-content-end" aria-hidden="true">
            <div className="hero-chat home-chat-card">
              <div className="assistant-label"><span className="bot"><Icon name="sparkle" size={17} /></span><span><strong>ShopVi gợi ý</strong><small className="d-block">Tìm theo nhu cầu của bạn</small></span></div>
              <div className="bubble me">Tai nghe chống ồn, đi làm, dưới 2 triệu</div>
              <div className="bubble ai">Mình sẽ ưu tiên mẫu còn hàng, đánh giá tốt và phù hợp ngân sách nhé.</div>
              <div className="assistant-tags"><span>🎧 Chống ồn</span><span>💸 Dưới 2 triệu</span><span>⭐ Đánh giá tốt</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="perks mb-5" aria-label="Điểm nổi bật">
        <div className="perk"><span className="ico"><Icon name="store" size={20} /></span><span><strong>Nhiều nhà bán</strong><br />Khám phá sản phẩm từ nhiều cửa hàng</span></div>
        <div className="perk"><span className="ico"><Icon name="sparkle" size={20} /></span><span><strong>AI tư vấn mua sắm</strong><br />Tìm kiếm bằng nhu cầu tự nhiên</span></div>
        <div className="perk"><span className="ico"><Icon name="truck" size={20} /></span><span><strong>Theo dõi đơn hàng</strong><br />Xem trạng thái và mã vận đơn</span></div>
        <div className="perk"><span className="ico"><Icon name="shield" size={20} /></span><span><strong>Thanh toán an tâm</strong><br />Kiểm tra đơn trước khi thanh toán</span></div>
      </section>

      {!!categories.data?.length && (
        <section className="mb-5">
          <div className="section-head"><div><div className="eyebrow">Chọn nhanh</div><h2>Mua sắm theo danh mục</h2></div><Link to="/products" className="small fw-semibold text-nowrap">Tất cả danh mục →</Link></div>
          <div className="cat-scroll">
            {categories.data.map((c, i) => <Link key={c.id} to={`/products?category=${c.slug}`} className={`cat-chip category-chip category-chip-${i % 5}`}><span className="category-dot"><Icon name="store" size={18} /></span><span>{c.name}</span><span aria-hidden="true" className="category-arrow">↗</span></Link>)}
          </div>
        </section>
      )}

      <section className="mb-5">
        <div className="section-head"><div><div className="eyebrow">Dễ chọn, dễ mua</div><h2>Sản phẩm trong tầm giá</h2><p className="text-muted small mb-0">Mẫu còn hàng, giá dưới 500.000₫</p></div><Link to="/products?sort=price_asc&maxPrice=500000&inStock=true" className="small fw-semibold text-nowrap">Xem thêm →</Link></div>
        <QueryState data={budget.data} isLoading={budget.isLoading} error={budget.error} onRetry={() => void budget.refetch()} isEmpty={(d) => d.data.length === 0} emptyText="Chưa có sản phẩm trong tầm giá này.">
          {(d) => <div className="row row-cols-2 row-cols-md-4 g-3">{d.data.map((p) => <div className="col" key={p.id}><ProductCard product={p} /></div>)}</div>}
        </QueryState>
      </section>

      <section className="mb-5">
        <div className="section-head"><div><div className="eyebrow">Vừa được thêm</div><h2>Sản phẩm mới</h2></div><Link to="/products" className="small fw-semibold text-nowrap">Xem tất cả →</Link></div>
        <QueryState data={latest.data} isLoading={latest.isLoading} error={latest.error} onRetry={() => void latest.refetch()} isEmpty={(d) => d.data.length === 0} emptyText="Chưa có sản phẩm.">
          {(d) => <div className="row row-cols-2 row-cols-md-4 g-3">{d.data.map((p) => <div className="col" key={p.id}><ProductCard product={p} /></div>)}</div>}
        </QueryState>
      </section>

      <section className="home-ai-cta mb-5">
        <div className="home-ai-icon"><Icon name="sparkle" size={25} /></div>
        <div className="flex-grow-1"><div className="eyebrow">Chưa biết chọn gì?</div><h2 className="h4 mb-1">Để ShopVi tìm cùng bạn</h2><p className="text-muted mb-0">Nói điều bạn cần, trợ lý sẽ tìm sản phẩm phù hợp từ danh mục hiện có.</p></div>
        {role === 'customer' ? <button type="button" onClick={openAssistant} className="btn btn-primary">Bắt đầu trò chuyện <span aria-hidden="true">→</span></button> : <Link to="/login" className="btn btn-primary">Đăng nhập để dùng AI</Link>}
      </section>
    </>
  );
}

