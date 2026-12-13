import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';

export type ToastProps = {
  /** Makna pesan. Default: info. */
  tone?: ToastTone;
  /** Kalimat utama, singkat. */
  title: ReactNode;
  /** Keterangan tambahan. */
  children?: ReactNode;
  /** Tombol tindak lanjut, misalnya "Urungkan". */
  action?: ReactNode;
  /** Jika diisi, tombol tutup muncul. */
  onClose?: () => void;
  /** Mengganti ikon dengan spinner. */
  loading?: boolean;
  className?: string;
};

const TONE: Record<ToastTone, { modifier: string | false; icon: string; role: 'status' | 'alert' }> = {
  info: { modifier: false, icon: 'bi-info-circle-fill', role: 'status' },
  success: { modifier: 'xui-toast-success', icon: 'bi-check-circle-fill', role: 'status' },
  warning: { modifier: 'xui-toast-warning', icon: 'bi-exclamation-triangle-fill', role: 'alert' },
  danger: { modifier: 'xui-toast-danger', icon: 'bi-x-octagon-fill', role: 'alert' },
};

/** Satu kotak toast. Biasanya tidak dipakai langsung. Pakai `useToast()`. */
export function Toast({ tone = 'info', title, children, action, onClose, loading = false, className }: ToastProps) {
  const config = TONE[tone];
  return (
    <div className={cx('toast show xui-toast', config.modifier, className)} role={config.role} aria-atomic="true" aria-busy={loading || undefined}>
      <div className="toast-body">
        {loading ? (
          <span className="spinner-border spinner-sm xui-toast-icon" aria-hidden="true" />
        ) : (
          <i className={cx('bi xui-toast-icon', config.icon)} aria-hidden="true" />
        )}
        <div className="xui-toast-content">
          <p className="xui-toast-title">{title}</p>
          {children ? <div className="xui-toast-text">{children}</div> : null}
          {action ? <div className="xui-toast-action">{action}</div> : null}
        </div>
        {onClose ? <button type="button" className="btn-close" aria-label="Tutup pemberitahuan" onClick={onClose} /> : null}
      </div>
    </div>
  );
}

export type ToastOptions = {
  tone?: ToastTone;
  title: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
  loading?: boolean;
  /** Lama tampil dalam milidetik. Default: 5000. Isi 0 agar tidak hilang sendiri. */
  duration?: number;
};

export type ToastApi = {
  /** Menampilkan toast dan mengembalikan id-nya. */
  show: (options: ToastOptions) => string;
  /** Menutup toast berdasarkan id. */
  dismiss: (id: string) => void;
};

type ToastEntry = ToastOptions & { id: string };

const ToastContext = createContext<ToastApi | null>(null);

function ToastTimer({ entry, onDone }: { entry: ToastEntry; onDone: (id: string) => void }) {
  const duration = entry.duration ?? 5000;
  useEffect(() => {
    if (duration <= 0) return undefined;
    const timer = window.setTimeout(() => onDone(entry.id), duration);
    return () => window.clearTimeout(timer);
  }, [duration, entry.id, onDone]);
  return (
    <Toast tone={entry.tone} title={entry.title} action={entry.action} loading={entry.loading} onClose={() => onDone(entry.id)}>
      {entry.message}
    </Toast>
  );
}

/** Pasang satu kali di akar aplikasi. Menyediakan `useToast()` untuk semua komponen di dalamnya. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);
  const counter = useRef(0);

  const dismiss = useCallback((id: string) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const show = useCallback((options: ToastOptions) => {
    counter.current += 1;
    const id = `toast-${counter.current}`;
    setEntries((current) => [...current, { ...options, id }]);
    return id;
  }, []);

  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-container xui-toast-container position-fixed bottom-0 end-0 p-3">
        {entries.map((entry) => (
          <ToastTimer key={entry.id} entry={entry} onDone={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** Mengambil fungsi `show` dan `dismiss`. Harus dipanggil di dalam `ToastProvider`. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast harus dipakai di dalam <ToastProvider>.');
  return api;
}
