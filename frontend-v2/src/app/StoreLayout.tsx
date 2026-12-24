import { Link, Outlet } from 'react-router-dom';
import { BrandMark } from '@/components/Icon';
import { AiChatWidget } from '@/features/ai/AiChatWidget';
import { useAuth } from '@/store/auth';
import { Navbar } from './Navbar';

export function StoreLayout() {
  const role = useAuth((s) => s.user?.role);
  return (
    <div className="d-flex flex-column min-vh-100">
      <a className="skip-link" href="#main">Bỏ qua điều hướng</a>
      <Navbar />
      <main id="main" className="container flex-grow-1 page-main"><Outlet /></main>
      <footer className="site-footer shopvi-footer">
        <div className="container footer-content">
          <div><Link to="/" className="brand"><BrandMark size={30} />ShopVi</Link><p>Sàn thương mại điện tử đa nhà bán tích hợp AI.</p></div>
          <div className="footer-links"><strong>KHÁM PHÁ</strong><Link to="/products">Sản phẩm</Link><Link to="/login">Tài khoản</Link></div>
          <div className="footer-links"><strong>SHOPVI</strong><span>Đề tài 25</span><span>Hỗ trợ mua sắm AI</span></div>
          <div className="footer-copyright">© 2026 SHOPVI. DỰ ÁN THƯƠNG MẠI ĐIỆN TỬ.</div>
        </div>
      </footer>
      {role === 'customer' && <AiChatWidget />}
    </div>
  );
}


