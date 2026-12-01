import { useEffect, useRef } from 'react';
import Button from './Button';

/**
 * Modal de confirmación reutilizable.
 *
 * Uso:
 *   <Modal
 *     open={isOpen}
 *     onClose={() => setIsOpen(false)}
 *     title="Eliminar alumna"
 *     description="¿Estás segura de eliminar este registro?"
 *     confirmLabel="Eliminar"
 *     confirmVariant="danger"
 *     onConfirm={handleDelete}
 *   />
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  confirmLabel = 'Confirmar',
  confirmVariant = 'primary',
  cancelLabel = 'Cancelar',
  onConfirm,
  loading = false,
}) {
  const overlayRef = useRef(null);

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // Bloquear scroll del body
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="glass-elevated rounded-2xl border border-white/20 shadow-2xl w-full max-w-md p-6 space-y-4">
        {/* Header */}
        {title && (
          <h3 id="modal-title" className="text-lg font-bold text-[#F5F5F7]">
            {title}
          </h3>
        )}

        {/* Descripción o contenido custom */}
        {description && (
          <p className="text-sm text-[#A1A1AA] leading-relaxed">{description}</p>
        )}
        {children}

        {/* Acciones */}
        <div className="flex gap-3 pt-2 justify-end">
          <Button variant="ghost" size="md" onClick={onClose}>
            {cancelLabel}
          </Button>
          {onConfirm && (
            <Button
              variant={confirmVariant}
              size="md"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? 'Procesando...' : confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
