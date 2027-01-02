const MOBILE_QUERY = '(max-width: 860px)';

export function initMobileNav(): void {
  const toggleBtn = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const menu = document.getElementById('site-menu') as HTMLElement | null;
  if (!toggleBtn || !menu) return;

  const hasNativePopover = Object.hasOwn(HTMLElement.prototype, 'popover');
  const mq = window.matchMedia(MOBILE_QUERY);

  const setExpanded = (open: boolean): void => {
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  const closeMenu = (): void => {
    if (hasNativePopover) {
      if (menu.matches(':popover-open')) {
        menu.hidePopover();
      }
    } else {
      menu.classList.remove(':popover-open');
    }
    setExpanded(false);
  };

  const syncLayout = (): void => {
    if (mq.matches) {
      if (!menu.hasAttribute('popover')) {
        menu.setAttribute('popover', 'auto');
      }
      setExpanded(hasNativePopover ? menu.matches(':popover-open') : menu.classList.contains(':popover-open'));
    } else {
      closeMenu();
      menu.removeAttribute('popover');
    }
  };

  if (hasNativePopover) {
    menu.addEventListener('toggle', (event) => {
      const toggleEvent = event as ToggleEvent;
      setExpanded(toggleEvent.newState === 'open');
    });
  } else {
    toggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      if (!mq.matches) return;
      const nextOpen = !menu.classList.contains(':popover-open');
      menu.classList.toggle(':popover-open', nextOpen);
      setExpanded(nextOpen);
    });

    document.addEventListener('click', (event) => {
      if (!mq.matches || !menu.classList.contains(':popover-open')) return;
      const target = event.target as Node | null;
      if (target && !menu.contains(target) && !toggleBtn.contains(target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains(':popover-open')) {
        closeMenu();
        toggleBtn.focus();
      }
    });
  }

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (mq.matches) closeMenu();
    });
  });

  syncLayout();
  mq.addEventListener('change', syncLayout);
}
