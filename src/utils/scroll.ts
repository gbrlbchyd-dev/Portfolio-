export function getScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth';
}

export function scrollToElement(
  id: string,
  prefersReducedMotion: boolean,
  block: ScrollLogicalPosition = 'start',
): boolean {
  if (typeof document === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({
    behavior: getScrollBehavior(prefersReducedMotion),
    block,
  });
  return true;
}
