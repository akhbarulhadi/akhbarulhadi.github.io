type Theme = 'dark' | 'light';

export function initThemeToggle(): () => void {
  const themeBtn = document.getElementById('theme-toggle') as HTMLButtonElement | null;

  const getCurrentTheme = (): Theme => {
    const raw = document.documentElement.getAttribute('data-theme');
    return raw === 'light' ? 'light' : 'dark';
  };

  const syncThemeState = (): void => {
    if (themeBtn) {
      themeBtn.setAttribute('aria-checked', getCurrentTheme() === 'dark' ? 'true' : 'false');
    }
  };

  const applyTheme = (next: Theme): void => {
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors in private browsing or restricted contexts.
    }
    syncThemeState();
  };

  const toggleTheme = (): void => {
    const next: Theme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithViewTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!docWithViewTransition.startViewTransition || prefersReduced || !themeBtn) {
      applyTheme(next);
      return;
    }

    const rect = themeBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = docWithViewTransition.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    });
  };

  syncThemeState();
  themeBtn?.addEventListener('click', toggleTheme);

  return toggleTheme;
}
