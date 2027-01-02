import type { ClientPortfolioPayload } from '../data/portfolio';
import { initInteractions } from './interactions';
import { initMobileNav } from './mobile-nav';
import { initOverlays } from './overlays';
import { initTerminalAndPalette } from './terminal';
import { initThemeToggle } from './theme';

const payloadEl = document.getElementById('portfolio-payload');
if (payloadEl?.textContent) {
  const payload = JSON.parse(payloadEl.textContent) as ClientPortfolioPayload;
  const toggleTheme = initThemeToggle();
  initMobileNav();
  initInteractions();
  const overlays = initOverlays(payload.projects);
  initTerminalAndPalette(payload, toggleTheme, overlays);
}
