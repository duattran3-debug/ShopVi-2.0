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
      <footer className="site-footer py-4">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <Link to="/" className="brand fs-6"><BrandMark size={26} />ShopVi</Link>
          <span>Sàn TMĐT đa nhà bán hàng tích hợp AI · Đề tài 25</span>
        </div>
      </footer>
      {role === 'customer' && <AiChatWidget />}
    </div>
  );
}

