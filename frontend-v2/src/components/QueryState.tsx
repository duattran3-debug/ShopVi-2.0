import type { ReactNode } from 'react';
import { errorMessage } from '@/lib/errors';
import { Icon } from './Icon';

interface Props<T> {
  data: T | undefined;
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  isEmpty?: (data: T) => boolean;
  emptyText?: string;
  emptyAction?: ReactNode;
  children: (data: T) => ReactNode;
}

/** Every screen has 3 states (design 11.1): loading, error with retry, empty. */
export function QueryState<T>({ data, isLoading, error, onRetry, isEmpty, emptyText = 'Chưa có dữ liệu.', emptyAction, children }: Props<T>) {
  if (isLoading) return <Spinner />;
  if (error || data === undefined) {
    return (
      <div className="state-box error" role="alert">
        <div className="ico"><Icon name="alert" size={28} /></div>
        <p className="mb-3">{errorMessage(error)}</p>
        <button className="btn btn-outline-secondary" onClick={onRetry}>Thử lại</button>
      </div>
    );
  }
  if (isEmpty?.(data)) {
    return (
      <div className="state-box">
        <div className="ico"><Icon name="inbox" size={28} /></div>
        <p className="mb-3">{emptyText}</p>
        {emptyAction}
      </div>
    );
  }
  return <>{children(data)}</>;
}

/** Loading: khung xương mờ thay cho vòng xoay, đỡ giật layout. */
export function Spinner({ small = false }: { small?: boolean }) {
  if (small) {
    return (
      <div className="text-center py-2" role="status">
        <div className="spinner-border spinner-border-sm text-primary" />
        <span className="visually-hidden">Đang tải…</span>
      </div>
    );
  }
  return (
    <div role="status" aria-busy="true">
      <span className="visually-hidden">Đang tải…</span>
      <div className="row row-cols-2 row-cols-md-4 g-3">
        {Array.from({ length: 4 }, (_, i) => (
          <div className="col" key={i}>
            <div className="skeleton" style={{ aspectRatio: '1 / 1.25' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
