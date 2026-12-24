import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BrandMark, Icon, type IconName } from '@/components/Icon';
import { useAuth } from '@/store/auth';
import { ThemeToggle, UnreadBell } from './Navbar';
import type { Role } from '@/types/api';

const MENU: Record<'seller' | 'admin', { to: string; label: string; icon: IconName; end?: boolean }[]> = {
  seller: [
    { to: '/seller', label: 'Tổng quan', icon: 'chart', end: true },
    { to: '/seller/products', label: 'Sản phẩm & tồn kho', icon: 'box' },
    { to: '/seller/orders', label: 'Đơn hàng', icon: 'list' },
    { to: '/seller/chats', label: 'Tin nhắn khách hàng', icon: 'chat' },
    { to: '/seller/profile', label: 'Hồ sơ cửa hàng', icon: 'store' },
  ],
  admin: [
    { to: '/admin', label: 'Tổng quan', icon: 'chart', end: true },
    { to: '/admin/sellers', label: 'Duyệt cửa hàng', icon: 'store' },
    { to: '/admin/users', label: 'Người dùng', icon: 'users' },
    { to: '/admin/categories', label: 'Danh mục', icon: 'grid' },
    { to: '/admin/audit', label: 'Nhật ký hoạt động', icon: 'log' },
  ],
};

export function DashboardLayout({ role }: { role: Extract<Role, 'seller' | 'admin'> }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Mobile: đóng ngăn kéo khi đổi trang.
  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <div className="dash">
      {open && <div className="dash-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={`dash-sidebar ${open ? 'open' : ''}`} aria-label="Điều hướng quản lý">
        <Link to="/" className="brand"><BrandMark />ShopVi</Link>
        <div className="dash-role">{role === 'admin' ? 'Quản trị sàn' : 'Kênh người bán'}</div>
        <nav className="nav flex-column gap-1">
          {MENU[role].map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end} className="nav-link"><Icon name={m.icon} size={18} />{m.label}</NavLink>
          ))}
        </nav>
        <div className="mt-auto pt-4">
          <div className="small text-truncate mb-2" style={{ color: '#8e96b8' }}>{user?.email}</div>
          <button className="btn btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
            style={{ background: 'rgba(255,255,255,.08)', color: '#e6e9f5', border: '1px solid rgba(255,255,255,.12)' }}
            onClick={() => void logout().then(() => navigate('/login'))}>
            <Icon name="logout" size={16} /> Đăng xuất
          </button>
        </div>
      </aside>
      <div className="dash-body">
        <header className="dash-top px-3 px-lg-4 py-2 d-flex align-items-center gap-2">
          <button className="icon-btn dash-burger" onClick={() => setOpen(true)} aria-label="Mở menu"><Icon name="menu" size={22} /></button>
          <div className="ms-auto d-flex align-items-center gap-1">
            <ThemeToggle />
            <UnreadBell />
            <span className="avatar ms-2" title={user?.fullName}>{user?.fullName.trim().charAt(0).toUpperCase() || '?'}</span>
          </div>
        </header>
        <main className="dash-content"><Outlet /></main>
      </div>
    </div>
  );
}

