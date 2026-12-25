import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { CloseGlyph } from './Icons';

interface DialogProps {
  label: string;
  closeLabel: string;
  onClose: () => void;
  /** `side` keeps the 3D room visible next to the panel on wide screens. */
  placement?: 'center' | 'side' | 'menu';
  /** Sits opposite the close button. */
  toolbar?: ReactNode;
  children: ReactNode;
}

const EXIT_MS = 150;

/** Native modal dialog: the browser handles focus containment, Escape and the inert page behind. */
export function Dialog({ label, closeLabel, onClose, placement = 'center', toolbar, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closing.current = false;
    el.showModal();
    // Start on the dialog itself, so its name is read first and no button looks preselected.
    el.focus();
    document.documentElement.classList.add('dialog-open');
    return () => {
      document.documentElement.classList.remove('dialog-open');
      el.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    ref.current?.setAttribute('data-closing', '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onClose, reduced ? 0 : EXIT_MS);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-label={label}
      data-placement={placement}
      className="ys-dialog"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div className="ys-dialog-body">
        <div className="ys-dialog-bar">
          {toolbar}
          <button type="button" onClick={requestClose} aria-label={closeLabel} className="icon-button ml-auto">
            <CloseGlyph size={16} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
