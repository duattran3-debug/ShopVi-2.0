import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { notificationsApi } from '@/api/notifications';
import { BrandMark, Icon } from '@/components/Icon';
import { useCart } from '@/hooks/useCart';
import { useTheme } from '@/hooks/useTheme';
import { qk } from '@/lib/queryKeys';
import { useAuth } from '@/store/auth';
import { roleHome } from './roleHome';

export function UnreadBell() {
  const { data } = useQuery({ queryKey: qk.unreadCount, queryFn: notificationsApi.unreadCount });
  return (
    <Link to="/notifications" className="icon-btn" aria-label={data ? `Thông báo (${data} chưa đọc)` : 'Thông báo'}>
      <Icon name="bell" size={20} />
      {!!data && <span className="badge rounded-pill count-dot">{data > 99 ? '99+' : data}</span>}
    </Link>
  );
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
    </button>
  );
}

function CartLink() {
  const { data } = useCart();
  return (
    <NavLink to="/cart" className={({ isActive }) => `icon-btn ${isActive ? 'active' : ''}`} aria-label={data?.totalQuantity ? `Giỏ hàng (${data.totalQuantity})` : 'Giỏ hàng'}>
      <Icon name="cart" size={20} />
      {!!data?.totalQuantity && <span className="badge rounded-pill count-dot">{data.totalQuantity}</span>}
    </NavLink>
  );
}

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);

  // Đóng menu khi bấm ra ngoài hoặc nhấn Esc.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  const search = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/products${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  return (
    <header className="site-nav">
      <div className="container inner">
        <Link className="brand" to="/"><BrandMark />ShopVi</Link>

        <form className="site-search" role="search" onSubmit={search}>
          <span className="search-ico"><Icon name="search" size={18} /></span>
          <input className="form-control" type="search" placeholder="Tìm sản phẩm, thương hiệu…" value={q} maxLength={100}
            onChange={(e) => setQ(e.target.value)} aria-label="Tìm kiếm" />
        </form>

        <ul className="nav-actions list-unstyled mb-0">
          <li><ThemeToggle /></li>
          {user?.role === 'customer' && <li><CartLink /></li>}
          {user && <li><UnreadBell /></li>}
          {user ? (
            <li className="dropdown position-relative ms-1" ref={menuRef}>
              <button className="user-chip" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-haspopup="menu">
                <span className="avatar">{user.fullName.trim().charAt(0).toUpperCase() || '?'}</span>
                <span className="d-none d-sm-inline text-truncate" style={{ maxWidth: 120 }}>{user.fullName}</span>
              </button>
              {menuOpen && (
                <ul className="dropdown-menu dropdown-menu-end show" onClick={() => setMenuOpen(false)}>
                  <li className="px-3 py-2 small text-muted text-truncate" style={{ maxWidth: 240 }}>{user.email}</li>
                  {user.role === 'customer' && (
                    <>
                      <li><Link className="dropdown-item" to="/orders">Đơn hàng của tôi</Link></li>
                      <li><Link className="dropdown-item" to="/chats">Tin nhắn cửa hàng</Link></li>
                      <li><Link className="dropdown-item" to="/account">Hồ sơ & địa chỉ</Link></li>
                      <li><Link className="dropdown-item" to="/seller/apply">Mở cửa hàng</Link></li>
                    </>
                  )}
                  {user.role !== 'customer' && <li><Link className="dropdown-item" to={roleHome(user.role)}>Khu vực quản lý</Link></li>}
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item" onClick={() => void logout().then(() => navigate('/'))}>Đăng xuất</button></li>
                </ul>
              )}
            </li>
          ) : (
            <>
              <li className="d-none d-sm-block"><Link className="btn btn-outline-secondary btn-sm" to="/login">Đăng nhập</Link></li>
              <li><Link className="btn btn-primary btn-sm" to="/register">Đăng ký</Link></li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
}

