import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent,
  type RefObject,
  type SyntheticEvent,
} from 'react';

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined' || !window.CSS?.supports) return false;
  return (
    window.CSS.supports('overlay', 'auto') &&
    window.CSS.supports('transition-behavior', 'allow-discrete')
  );
}

interface UsePixelDialogOptions {
  open: boolean;
  onClose: () => void;
  playBlip?: (kind: 'click' | 'hover' | 'success') => void;
  onOpen?: () => void;
  onBeforeClose?: () => void;
}

interface UsePixelDialogResult {
  dialogRef: RefObject<HTMLDialogElement>;
  requestClose: () => void;
  handleNativeCancel: (event: SyntheticEvent<HTMLDialogElement>) => void;
  handleNativeClose: () => void;
  handleDialogClick: (event: MouseEvent<HTMLDialogElement>) => void;
}

export function usePixelDialog({
  open,
  onClose,
  playBlip,
  onOpen,
  onBeforeClose,
}: UsePixelDialogOptions): UsePixelDialogResult {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closingRef = useRef(false);
  const onOpenRef = useRef(onOpen);
  const onBeforeCloseRef = useRef(onBeforeClose);
  onOpenRef.current = onOpen;
  onBeforeCloseRef.current = onBeforeClose;

  useEffect(() => {
    closingRef.current = false;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
    onOpenRef.current?.();
  }, [open]);

  const requestClose = useCallback(() => {
    onBeforeCloseRef.current?.();
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }
    if (closingRef.current) return;
    playBlip?.('click');

    if (supportsTopLayerExit()) {
      dialog.close();
      return;
    }

    closingRef.current = true;
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length === 0) {
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      dialog.close();
      return;
    }
    void Promise.race([
      Promise.allSettled(animations.map((a) => a.finished)),
      new Promise((resolve) => window.setTimeout(resolve, 400)),
    ]).then(() => {
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      if (dialog.open) {
        dialog.close();
      }
    });
  }, [onClose, playBlip]);

  const handleNativeCancel = useCallback(
    (event: SyntheticEvent<HTMLDialogElement>) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        requestClose();
      }
    },
    [requestClose],
  );

  const handleNativeClose = useCallback(() => {
    onBeforeCloseRef.current?.();
    closingRef.current = false;
    if (dialogRef.current) {
      dialogRef.current.removeAttribute('data-closing');
      dialogRef.current.returnValue = '';
    }
    onClose();
  }, [onClose]);

  const handleDialogClick = useCallback(
    (event: MouseEvent<HTMLDialogElement>) => {
      if (event.target === dialogRef.current) {
        requestClose();
      }
    },
    [requestClose],
  );

  return {
    dialogRef,
    requestClose,
    handleNativeCancel,
    handleNativeClose,
    handleDialogClick,
  };
}
