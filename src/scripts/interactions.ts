export async function copyText(text: string, btn?: HTMLElement | null): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = orig;
      }, 1400);
    }
  } catch {
    // Ignore clipboard permission errors.
  }
}

export function initInteractions(): void {
  // Cursor spotlight on bento cards
  document.querySelectorAll<HTMLElement>('.bento-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Delegated copy buttons
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target?.closest<HTMLElement>('[data-copy]');
    if (!btn) return;
    e.stopPropagation();
    copyText(btn.getAttribute('data-copy') || '', btn);
  });
}
