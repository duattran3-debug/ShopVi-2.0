import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { Spinner } from '@/components/QueryState';
import { AI_MESSAGE_MAX_LENGTH } from '@/lib/config';
import { describeAction } from './chatTypes';
import { useAiChat } from './useAiChat';

const SUGGESTIONS = [
  'Tìm giúp tôi vợt cầu lông dưới 2 triệu',
  'Giỏ hàng của tôi đang có gì?',
  'Bộ đồ cầu lông cho người mới tập, khoảng 1-2 triệu',
];

export function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const { items, sending, loadingHistory, send, reset, loadHistory, hasConversation } = useAiChat();
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) void loadHistory(); }, [open, loadHistory]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [items, sending, open]);
  useEffect(() => {
    const openAssistant = () => setOpen(true);
    window.addEventListener('shopai:open', openAssistant);
    return () => window.removeEventListener('shopai:open', openAssistant);
  }, []);

  const submit = () => {
    if (!draft.trim() || sending) return;
    void send(draft);
    setDraft('');
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
  };

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Đóng trợ lý' : 'Mở trợ lý mua sắm'} aria-expanded={open}>
        <Icon name={open ? 'close' : 'sparkle'} size={26} />
      </button>
      {open && (
        <section className="card chat-panel" aria-label="Trợ lý mua sắm AI">
          <header className="chat-head">
            <div className="who">
              <span className="bot"><Icon name="sparkle" size={20} /></span>
              <div><strong className="d-block lh-sm">Trợ lý ShopVi</strong><span className="small" style={{ opacity: .85 }}><span className="dot" />Sẵn sàng giúp bạn</span></div>
            </div>
            {hasConversation && <button className="btn btn-sm btn-light" onClick={reset} disabled={sending}>Cuộc mới</button>}
          </header>
          <div className="chat-log p-3" ref={logRef} aria-live="polite">
            {loadingHistory && <Spinner small />}
            {!loadingHistory && items.length === 0 && (
              <div className="text-muted small">
                <p>Xin chào! Hãy cho tôi biết bạn cần mua gì (ngân sách, thương hiệu, nơi bán…). Tôi sẽ tìm sản phẩm thật và thêm vào giỏ cho bạn.</p>
                <div className="d-flex flex-column gap-2">
                  {SUGGESTIONS.map((s) => <button key={s} className="suggest" onClick={() => void send(s)}>{s}</button>)}
                </div>
              </div>
            )}
            {items.map((m) => (
              <div key={m.id} className={`mb-3 d-flex flex-column ${m.role === 'user' ? 'align-items-end' : 'align-items-start'}`}>
                <div className={`chat-bubble px-3 py-2 ${m.role === 'user' ? 'me' : m.failed ? 'fail' : 'ai'}`}>{m.content}</div>
                {!!m.productCards?.length && (
                  <div className="row row-cols-2 g-2 mt-1 w-100">
                    {m.productCards.map((p) => <div className="col" key={p.id}><ProductCard product={p} compact /></div>)}
                  </div>
                )}
                {m.actions?.map((a, i) => (
                  <div key={`${a.productId}-${i}`} className="small text-success mt-1">✔ {describeAction(a)} · <Link to="/cart">Xem giỏ hàng</Link></div>
                ))}
              </div>
            ))}
            {sending && <div className="chat-bubble ai px-3 py-2 d-inline-block typing" role="status" aria-label="Trợ lý đang trả lời"><span /><span /><span /></div>}
          </div>
          <footer className="card-footer" style={{ background: 'var(--surface)' }}>
            <textarea className="form-control mb-2" rows={2} placeholder="Nhập tin nhắn… (Enter để gửi)" value={draft} maxLength={AI_MESSAGE_MAX_LENGTH}
              onChange={(e) => setDraft(e.target.value)} onKeyDown={onKey} aria-label="Tin nhắn" />
            <div className="d-flex justify-content-between align-items-center">
              <span className="small text-muted">{draft.length}/{AI_MESSAGE_MAX_LENGTH}</span>
              <button className="btn btn-primary btn-sm d-flex align-items-center gap-1" onClick={submit} disabled={sending || !draft.trim()}>
                Gửi <Icon name="send" size={14} />
              </button>
            </div>
            <div className="small text-muted mt-1">Trợ lý chỉ tìm kiếm và chỉnh giỏ hàng; bạn tự kiểm tra và bấm thanh toán.</div>
          </footer>
        </section>
      )}
    </>
  );
}

