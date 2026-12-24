import { Link } from 'react-router-dom';
import { Icon } from '@/components/Icon';
import { QueryState } from '@/components/QueryState';
import { productImage } from '@/components/ProductCard';
import { useCart, useCartMutations } from '@/hooks/useCart';
import { MAX_CART_LINE_QUANTITY } from '@/lib/config';
import { formatVnd } from '@/lib/format';
import type { CartLine } from '@/types/api';

function LineIssue({ line }: { line: CartLine }) {
  if (line.unavailable) return <div className="small text-danger">Sản phẩm không còn được bán — vui lòng xóa khỏi giỏ.</div>;
  if (line.insufficientStock) return <div className="small text-warning-emphasis">Chỉ còn {line.stockQty} sản phẩm — vui lòng giảm số lượng.</div>;
  return null;
}

export function CartPage() {
  const cart = useCart();
  const { update, remove, clear } = useCartMutations();
  const busy = update.isPending || remove.isPending || clear.isPending;

  return (
    <>
      <h1 className="h3 mb-4">Giỏ hàng</h1>
      <QueryState data={cart.data} isLoading={cart.isLoading} error={cart.error} onRetry={() => void cart.refetch()}
        isEmpty={(c) => c.itemCount === 0} emptyText="Giỏ hàng của bạn đang trống."
        emptyAction={<Link to="/products" className="btn btn-primary">Tiếp tục mua sắm</Link>}>
        {(c) => (
          <div className="row g-4">
            <div className="col-lg-8">
              {c.groups.map((g) => (
                <div className="card mb-3" key={g.seller.id}>
                  <div className="card-header bg-transparent d-flex align-items-center gap-2"><Icon name="store" size={17} /> {g.seller.shopName} <span className="small text-muted fw-normal">· {g.seller.province}</span></div>
                  <ul className="list-group list-group-flush">
                    {g.items.map((l) => (
                      <li className="list-group-item" key={l.id}>
                        <div className="d-flex gap-3 align-items-center flex-wrap">
                          <img src={productImage(l.imageUrl)} alt="" width={64} height={64} className="rounded-3 object-fit-cover flex-shrink-0" />
                          <div className="flex-grow-1" style={{ minWidth: 160 }}>
                            <Link to={`/products/${l.productId}`} className="text-decoration-none fw-semibold text-body">{l.name}</Link>
                            <div className="small text-muted">{formatVnd(l.unitPrice)} / sản phẩm</div>
                            <LineIssue line={l} />
                          </div>
                          <input aria-label={`Số lượng ${l.name}`} type="number" className="form-control form-control-sm" style={{ width: 80 }}
                            min={1} max={MAX_CART_LINE_QUANTITY} defaultValue={l.quantity} key={`${l.id}-${l.quantity}`} disabled={busy || l.unavailable}
                            onBlur={(e) => {
                              const q = Math.min(MAX_CART_LINE_QUANTITY, Math.max(1, Math.floor(Number(e.target.value)) || 1));
                              if (q !== l.quantity) update.mutate({ itemId: l.id, quantity: q });
                              else e.target.value = String(l.quantity);
                            }} />
                          <div className="text-end price" style={{ width: 110 }}>{formatVnd(l.lineTotal)}</div>
                          <button className="icon-btn text-danger" style={{ width: 36, height: 36 }} disabled={busy} onClick={() => remove.mutate(l.id)} aria-label={`Xóa ${l.name}`}><Icon name="trash" size={18} /></button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="card-footer bg-transparent text-end small">Tạm tính shop: <strong>{formatVnd(g.subtotal)}</strong></div>
                </div>
              ))}
              <button className="btn btn-link text-danger p-0" disabled={busy} onClick={() => clear.mutate()}>Xóa toàn bộ giỏ hàng</button>
            </div>
            <div className="col-lg-4">
              <div className="card sticky-summary"><div className="card-body p-4">
                <h2 className="h5 mb-3">Tóm tắt đơn hàng</h2>
                <div className="d-flex justify-content-between"><span>Tạm tính ({c.totalQuantity} sản phẩm)</span><strong className="price fs-5">{formatVnd(c.subtotal)}</strong></div>
                <div className="small text-muted my-2 mb-3">Phí vận chuyển được tính ở bước thanh toán.</div>
                {c.hasIssues && <div className="alert alert-warning small">Giỏ hàng có sản phẩm không hợp lệ. Hãy xử lý trước khi thanh toán.</div>}
                {c.hasIssues
                  ? <button className="btn btn-primary btn-lg w-100" disabled>Thanh toán</button>
                  : <Link to="/checkout" className="btn btn-primary btn-lg w-100">Thanh toán</Link>}
              </div></div>
            </div>
          </div>
        )}
      </QueryState>
    </>
  );
}
