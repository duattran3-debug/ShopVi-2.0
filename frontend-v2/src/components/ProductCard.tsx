import { Link } from 'react-router-dom';
import { formatVnd } from '@/lib/format';
import type { ProductListItem } from '@/types/api';
import { Rating } from './Rating';

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0fb"/><stop offset="1" stop-color="#dfe2f6"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><g fill="none" stroke="#a3a8d6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(105 100)"><path d="M45 5 5 25v40l40 20 40-20V25z"/><path d="M5 25l40 20 40-20M45 85V45"/></g><text x="50%" y="268" fill="#8a90c4" font-family="sans-serif" font-size="15" text-anchor="middle">Chưa có ảnh</text></svg>',
);
export const productImage = (url: string | null): string => url ?? PLACEHOLDER;

interface Props { product: ProductListItem; compact?: boolean; action?: React.ReactNode }

export function ProductCard({ product: p, compact = false, action }: Props) {
  const soldOut = p.stockQty === 0;
  return (
    <div className="card h-100 product-card">
      <div className="thumb">
        <Link to={`/products/${p.id}`} className="ratio ratio-1x1" tabIndex={-1} aria-hidden="true">
          <img src={productImage(p.imageUrl)} alt="" loading="lazy" className="object-fit-cover" style={soldOut ? { opacity: .55 } : undefined} />
        </Link>
        {soldOut && <span className="tag badge text-bg-secondary">Hết hàng</span>}
      </div>
      <div className={`card-body d-flex flex-column gap-1 ${compact ? 'p-2' : 'p-3'}`}>
        <Link to={`/products/${p.id}`} className={`name text-decoration-none ${compact ? 'small' : ''} line-clamp-2`}>{p.name}</Link>
        <div className={`price ${compact ? '' : 'fs-5'}`}>{formatVnd(p.price)}</div>
        <Rating value={p.ratingAvg} />
        <div className="shop-line text-truncate">{p.shopName} · {p.province}</div>
        {action && <div className="mt-auto pt-2">{action}</div>}
      </div>
    </div>
  );
}
