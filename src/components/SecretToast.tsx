import { useRetro } from '../context/RetroContext';

export function SecretToast() {
  const { secretToast, dismissSecretToast, playBlip } = useRetro();

  if (!secretToast) {
    return null;
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      className="secret-toast pixel-box p-3 sm:p-3.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-pixel text-xs text-dmg-accent uppercase tracking-wide">
            SECRET {secretToast.count}/{secretToast.total}
          </p>
          <p className="mt-1 font-pixel-body text-sm font-bold text-dmg-ink leading-snug">
            {secretToast.message}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playBlip('click');
            dismissSecretToast();
          }}
          aria-label="Dismiss notification"
          className="pixel-toggle shrink-0 px-2"
        >
          X
        </button>
      </div>
    </aside>
  );
}
