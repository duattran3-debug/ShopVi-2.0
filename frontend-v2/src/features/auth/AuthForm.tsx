import type { ReactNode } from 'react';
import { BrandMark } from '@/components/Icon';

interface FieldProps {
  id: string; label: string; type?: string; value: string; error?: string;
  onChange: (v: string) => void; autoComplete?: string; maxLength?: number; placeholder?: string;
}
export function Field({ id, label, type = 'text', value, error, onChange, autoComplete, maxLength, placeholder }: FieldProps) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{label}</label>
      <input id={id} type={type} className={`form-control form-control-lg ${error ? 'is-invalid' : ''}`} style={{ fontSize: '1rem' }} value={value} autoComplete={autoComplete}
        maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="d-flex align-items-center gap-2 mb-3"><BrandMark /><span className="brand fs-5">ShopVi</span></div>
        <h1 className="h3 mb-1">{title}</h1>
        {subtitle && <p className="text-muted mb-4">{subtitle}</p>}
        {!subtitle && <div className="mb-4" />}
        {children}
      </div>
    </div>
  );
}

