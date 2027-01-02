import type { ClientProjectItem } from '../data/portfolio';

export interface OverlayController {
  openDrawer: (idx: number) => void;
  closeDrawer: () => void;
  closeLightbox: () => void;
}

export function initOverlays(projects: ClientProjectItem[]): OverlayController {
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerMeta = document.getElementById('drawer-meta');
  const drawerSummary = document.getElementById('drawer-summary');
  const installWrap = document.getElementById('drawer-install');
  const highlightsList = document.getElementById('drawer-highlights');
  const stackWrap = document.getElementById('drawer-stack');
  const linksWrap = document.getElementById('drawer-links');

  const closeDrawer = (): void => {
    drawerOverlay?.classList.remove('open');
  };

  const openDrawer = (idx: number): void => {
    const project = projects[idx];
    if (!project || !drawerOverlay) return;

    if (drawerTitle) drawerTitle.textContent = project.title;
    if (drawerMeta) drawerMeta.textContent = `${project.category} · ${project.role} · ${project.period}`;
    if (drawerSummary) drawerSummary.textContent = project.summary;

    if (installWrap) {
      installWrap.replaceChildren();
      if (project.installCommand) {
        const box = document.createElement('div');
        box.className = 'install-box';

        const code = document.createElement('code');
        code.textContent = project.installCommand;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'copy-btn';
        btn.setAttribute('data-copy', project.installCommand);
        btn.textContent = 'Copy';

        box.append(code, btn);
        installWrap.appendChild(box);
      }
    }

    if (highlightsList) {
      highlightsList.replaceChildren();
      (project.highlights || []).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsList.appendChild(li);
      });
    }

    if (stackWrap) {
      stackWrap.replaceChildren();
      (project.stack || []).forEach((tech) => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = tech;
        stackWrap.appendChild(chip);
      });
    }

    if (linksWrap) {
      linksWrap.replaceChildren();
      (project.links || [])
        .filter((link) => Boolean(link.url))
        .forEach((link) => {
          const anchor = document.createElement('a');
          anchor.className = 'btn btn-primary';
          anchor.href = link.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.textContent = `${link.label} ↗`;
          linksWrap.appendChild(anchor);
        });
    }

    drawerOverlay.classList.add('open');
  };

  // Image lightbox modal
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const lightboxTitle = document.getElementById('lightbox-title');
  const closeLightbox = (): void => {
    lightboxOverlay?.classList.remove('open');
  };

  document.querySelectorAll<HTMLElement>('[data-lightbox]').forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = img.getAttribute('data-lightbox') || '';
      const title = img.getAttribute('data-lightbox-title') || '';
      if (lightboxImg) {
        lightboxImg.setAttribute('src', src);
        lightboxImg.setAttribute('alt', `${title} screenshot`);
      }
      if (lightboxTitle) lightboxTitle.textContent = title;
      lightboxOverlay?.classList.add('open');
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightboxOverlay?.addEventListener('click', (e) => {
    if (e.target === lightboxOverlay) closeLightbox();
  });

  document.querySelectorAll<HTMLElement>('[data-project-idx]').forEach((card) => {
    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      openDrawer(Number(card.getAttribute('data-project-idx')));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(Number(card.getAttribute('data-project-idx')));
      }
    });
  });

  document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) closeDrawer();
  });

  return { openDrawer, closeDrawer, closeLightbox };
}
