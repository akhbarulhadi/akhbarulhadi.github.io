import type { ClientPortfolioPayload } from '../data/portfolio';
import { copyText } from './interactions';
import type { OverlayController } from './overlays';

interface CommandAction {
  label: string;
  hint: string;
  run: () => void;
}

function makeSpan(text: string, className?: string): HTMLSpanElement {
  const span = document.createElement('span');
  if (className) span.className = className;
  span.textContent = text;
  return span;
}

export function initTerminalAndPalette(
  payload: ClientPortfolioPayload,
  themeBtn: HTMLButtonElement | null,
  overlays: OverlayController,
): void {
  const { profile, projects, skills, whoamiLocation, primaryInstallCommand } = payload;

  // Interactive Mini Terminal
  const termForm = document.getElementById('term-form') as HTMLFormElement | null;
  const termInput = document.getElementById('term-input') as HTMLInputElement | null;
  const termOut = document.getElementById('term-output');

  const appendLine = (...nodes: (Node | string)[]): void => {
    if (!termOut) return;
    const p = document.createElement('p');
    p.className = 'term-line';
    p.append(...nodes);
    termOut.appendChild(p);
    termOut.scrollTop = termOut.scrollHeight;
  };

  const termCommands: Record<string, () => void> = {
    help: () => {
      appendLine(
        makeSpan('Available commands:', 'term-accent'),
        ' whoami, projects, skills, contact, theme, clear',
      );
    },
    whoami: () => {
      appendLine(`${profile.name} — ${profile.role}\n${whoamiLocation}`);
    },
    projects: () => {
      const nodes: (Node | string)[] = [];
      projects.forEach((project, idx) => {
        if (idx > 0) nodes.push('\n');
        nodes.push(`${idx + 1}. ${project.title} `);
        nodes.push(makeSpan(`[${project.category}]`, 'term-muted'));
      });
      appendLine(...nodes);
    },
    skills: () => {
      const nodes: (Node | string)[] = [];
      skills.forEach((group, idx) => {
        if (idx > 0) nodes.push('\n');
        nodes.push(makeSpan(`${group.group}:`, 'term-amber'));
        nodes.push(` ${group.items.join(', ')}`);
      });
      appendLine(...nodes);
    },
    contact: () => {
      appendLine(
        `Email: ${profile.email}\nLinkedIn: ${profile.linkedinUrl}\nGitHub: ${profile.githubUrl}`,
      );
    },
    theme: () => {
      themeBtn?.click();
      appendLine('Switched theme.');
    },
    clear: () => {
      termOut?.replaceChildren();
    },
  };

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!termInput) return;
    const raw = termInput.value.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    appendLine(makeSpan('$', 'term-prompt'), ` ${raw}`);

    const handler = termCommands[cmd];
    if (handler) {
      handler();
    } else {
      appendLine(
        makeSpan(`Unknown command: ${cmd}. Type `, 'term-muted'),
        makeSpan('help', 'term-accent'),
        makeSpan('.', 'term-muted'),
      );
    }

    termInput.value = '';
  });

  // Command Palette (Ctrl+K)
  const cmdOverlay = document.getElementById('cmd-overlay');
  const cmdInput = document.getElementById('cmd-input') as HTMLInputElement | null;
  const cmdList = document.getElementById('cmd-list');

  const actions: CommandAction[] = [
    { label: 'Jump to Experience', hint: '#experience', run: () => { location.hash = '#experience'; } },
    { label: 'Jump to Projects', hint: '#projects', run: () => { location.hash = '#projects'; } },
    { label: 'Jump to Skills', hint: '#skills', run: () => { location.hash = '#skills'; } },
    { label: 'Jump to Certifications', hint: '#certifications', run: () => { location.hash = '#certifications'; } },
    { label: 'Copy Email', hint: profile.email, run: () => { copyText(profile.email); } },
    ...(primaryInstallCommand
      ? [{
          label: `Copy ${primaryInstallCommand}`,
          hint: 'PyPI',
          run: () => { copyText(primaryInstallCommand); },
        }]
      : []),
    { label: 'Toggle Dark / Light Theme', hint: 'Theme', run: () => themeBtn?.click() },
    ...projects.map((project, idx) => ({
      label: `Inspect: ${project.title}`,
      hint: project.category,
      run: () => overlays.openDrawer(idx),
    })),
  ];

  const renderCmd = (query = ''): void => {
    if (!cmdList) return;
    const q = query.toLowerCase();
    const filtered = actions.filter(
      (action) => action.label.toLowerCase().includes(q) || action.hint.toLowerCase().includes(q),
    );

    cmdList.replaceChildren();
    filtered.forEach((action) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item';
      btn.append(makeSpan(action.label), makeSpan(action.hint, 'cmd-hint'));
      btn.addEventListener('click', () => {
        cmdOverlay?.classList.remove('open');
        action.run();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  };

  const openCmd = (): void => {
    if (!cmdOverlay || !cmdInput) return;
    cmdOverlay.classList.add('open');
    cmdInput.value = '';
    renderCmd();
    setTimeout(() => cmdInput.focus(), 10);
  };

  document.getElementById('cmd-trigger')?.addEventListener('click', openCmd);
  cmdInput?.addEventListener('input', () => renderCmd(cmdInput.value));
  cmdOverlay?.addEventListener('click', (e) => {
    if (e.target === cmdOverlay) cmdOverlay.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmd();
    } else if (e.key === 'Escape') {
      cmdOverlay?.classList.remove('open');
      overlays.closeDrawer();
      overlays.closeLightbox();
    }
  });
}
