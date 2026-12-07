import { useEffect, useRef, useState } from 'react';
import { isPageEnabled, useSite } from '../context/SiteContext';
import { getDesignSystemMeta } from '../data/themes';
import { PageId } from '../types/site';

interface TerminalLine {
  id: string;
  kind: 'command' | 'output' | 'accent' | 'error';
  text: string;
}

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'services',
  'skills',
  'projects',
  'certs',
  'npx sameer-rehman',
  'contact',
  'clear',
];

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'about',
  'services',
  'skills',
  'projects',
  'certs',
  'education',
  'contact',
  'theme',
  'ls',
  'open',
  'npx sameer-rehman',
  'clear',
];

export function TerminalPage() {
  const { config, navigate } = useSite();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>(() => [
    {
      id: 'init-1',
      kind: 'accent',
      text: `${config.profile.fullName} — Cloud Engineer Interactive Shell`,
    },
    {
      id: 'init-2',
      kind: 'output',
      text: 'Type "help" to list commands, or click a quick command below.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({
        ...l,
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      })),
    ]);
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const promptEcho: Omit<TerminalLine, 'id'> = {
      kind: 'command',
      text: `sameer@aws-cloud:~$ ${trimmed}`,
    };

    const output: Omit<TerminalLine, 'id'>[] = [promptEcho];

    if (cmd === 'help') {
      output.push(
        { kind: 'accent', text: 'Available Commands:' },
        { kind: 'output', text: '  whoami              Print identity, role, and location' },
        { kind: 'output', text: '  about               Show engineering summary and philosophy' },
        { kind: 'output', text: '  services            List available freelance & cloud services' },
        { kind: 'output', text: '  skills              List categorized AWS, IaC, and Linux skills' },
        { kind: 'output', text: '  projects            Show active portfolio architectures' },
        { kind: 'output', text: '  certs               Show verified credentials and exam roadmap' },
        { kind: 'output', text: '  education           Display academic background' },
        { kind: 'output', text: '  contact             Print email, LinkedIn, and availability' },
        { kind: 'output', text: '  theme               Show active design system tokens' },
        { kind: 'output', text: '  npx sameer-rehman   Print CLI business card' },
        { kind: 'output', text: '  ls                  List enabled site pages' },
        { kind: 'output', text: '  open <page>         Navigate to a page (e.g. open services)' },
        { kind: 'output', text: '  clear               Clear terminal output' }
      );
    } else if (cmd === 'services') {
      const visible = config.services.filter((s) => s.visible);
      if (visible.length === 0) {
        output.push({ kind: 'output', text: 'No active services listed.' });
      } else {
        visible.forEach((s, idx) => {
          output.push({
            kind: 'accent',
            text: `0${idx + 1}. ${s.title} (${s.startingPrice} · ${s.timeline})`,
          });
          output.push({ kind: 'output', text: `    ${s.summary}` });
        });
        output.push({
          kind: 'output',
          text: 'Tip: run "open services" to submit a project brief.',
        });
      }
    } else if (cmd === 'whoami') {
      output.push(
        { kind: 'accent', text: config.profile.fullName },
        { kind: 'output', text: config.profile.headline },
        { kind: 'output', text: `Location:     ${config.profile.location}` },
        { kind: 'output', text: `Availability: ${config.profile.availability}` }
      );
    } else if (cmd === 'about') {
      config.profile.aboutParagraphs.forEach((p) => {
        output.push({ kind: 'output', text: p });
      });
      output.push({ kind: 'accent', text: config.profile.philosophy });
    } else if (cmd === 'skills') {
      config.skills
        .filter((s) => s.visible)
        .forEach((group) => {
          output.push({
            kind: 'accent',
            text: `${group.category}:`,
          });
          output.push({
            kind: 'output',
            text: `  ${group.items.join(' · ')}`,
          });
        });
    } else if (cmd === 'projects') {
      const visible = config.projects.filter((p) => p.visible);
      if (visible.length === 0) {
        output.push({ kind: 'output', text: 'No visible projects configured.' });
      } else {
        visible.forEach((p, idx) => {
          output.push({
            kind: 'accent',
            text: `0${idx + 1}. ${p.title} (${p.category})`,
          });
          output.push({ kind: 'output', text: `    Stack: ${p.stack.join(', ')}` });
          output.push({ kind: 'output', text: `    ${p.summary}` });
        });
      }
    } else if (cmd === 'certs') {
      config.certifications
        .filter((c) => c.visible)
        .forEach((c) => {
          output.push({
            kind: 'accent',
            text: `[${c.status === 'earned' ? 'EARNED' : 'IN PROGRESS'}] ${c.title}`,
          });
          output.push({
            kind: 'output',
            text: `  Issuer: ${c.issuer} · ${c.issuedDate}${
              c.credentialId ? ` · Credential ID: ${c.credentialId}` : ''
            }`,
          });
        });
    } else if (cmd === 'education') {
      output.push(
        { kind: 'accent', text: config.profile.education.institution },
        {
          kind: 'output',
          text: `${config.profile.education.focus} · ${config.profile.education.location}`,
        }
      );
    } else if (cmd === 'contact') {
      output.push(
        { kind: 'output', text: `Email:    ${config.profile.email}` },
        { kind: 'output', text: `LinkedIn: ${config.profile.linkedinUrl}` },
        { kind: 'output', text: `Status:   ${config.profile.availability}` }
      );
    } else if (cmd === 'theme') {
      const meta = getDesignSystemMeta(config.activeTheme);
      output.push(
        { kind: 'accent', text: `Active Design System: ${meta.name} (${meta.mode} mode)` },
        { kind: 'output', text: `Typography: ${meta.fonts.display} / ${meta.fonts.body} / ${meta.fonts.mono}` },
        { kind: 'output', text: `Accent: ${meta.swatches.accent} · Canvas: ${meta.swatches.canvas}` }
      );
    } else if (trimmed.toLowerCase() === 'npx sameer-rehman') {
      output.push(
        { kind: 'accent', text: '┌──────────────────────────────────────────────────────────┐' },
        { kind: 'accent', text: `│  ${config.profile.fullName.padEnd(56)}│` },
        { kind: 'output', text: `│  ${'Cloud Engineer · AWS · Terraform · Docker · Linux'.padEnd(56)}│` },
        { kind: 'output', text: `│  ${'Location: Jhelum, Punjab, Pakistan (Remote Ready)'.padEnd(56)}│` },
        { kind: 'output', text: `│  ${`Email:    ${config.profile.email}`.slice(0, 56).padEnd(56)}│` },
        { kind: 'output', text: `│  ${'LinkedIn: linkedin.com/in/muhammad-sameer-rehman'.padEnd(56)}│` },
        { kind: 'accent', text: '└──────────────────────────────────────────────────────────┘' }
      );
    } else if (cmd === 'ls') {
      const pages: PageId[] = [
        'home',
        'about',
        'services',
        'portfolio',
        'resume',
        'journey',
        'blog',
        'terminal',
        'infrastructure',
        'design-system',
        'contact',
      ];
      const enabled = pages.filter((p) => isPageEnabled(config, p));
      output.push({ kind: 'output', text: enabled.join('   ') });
    } else if (cmd === 'open') {
      const target = args[0] as PageId | undefined;
      if (!target) {
        output.push({ kind: 'error', text: 'Usage: open <page> (e.g. open portfolio, open resume)' });
      } else if (isPageEnabled(config, target)) {
        output.push({ kind: 'accent', text: `Navigating to /${target}...` });
        appendLines(output);
        setInput('');
        window.setTimeout(() => navigate(target), 220);
        return;
      } else {
        output.push({ kind: 'error', text: `Page "${target}" is not available or disabled.` });
      }
    } else {
      output.push({
        kind: 'error',
        text: `Command not found: "${trimmed}". Type "help" for available commands.`,
      });
    }

    appendLines(output);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <div className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 space-y-8">
      <header className="max-w-3xl space-y-3">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Interactive CLI · Live Portfolio Shell
        </p>
        <h1
          className="font-display font-bold tracking-tight"
          style={{
            fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Terminal
        </h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Query skills, certifications, projects, and contact details directly from the
          command line. Supports Tab autocomplete and Up/Down command history.
        </p>
      </header>

      {/* Terminal Viewport */}
      <div
        className="overflow-hidden"
        style={{
          backgroundColor: 'var(--surface-code)',
          border: '1px solid var(--border-strong)',
          borderRadius: 'var(--radius-card)',
        }}
        onClick={() => inputRef.current?.focus()}
      >
        {/* Minimal Window Bar */}
        <div
          className="px-4 py-3 flex items-center justify-between text-xs font-mono-code"
          style={{
            borderBottom: '1px solid rgba(255,255,255,0.09)',
            color: '#94A3B8',
          }}
        >
          <span>sameer@aws-cloud:~</span>
          <span>bash · interactive</span>
        </div>

        <div
          ref={scrollRef}
          className="p-5 sm:p-6 h-[420px] overflow-y-auto font-mono-code text-xs sm:text-[13px] leading-relaxed space-y-1.5"
        >
          {lines.map((line) => (
            <pre
              key={line.id}
              className="whitespace-pre-wrap break-words font-mono-code"
              style={{
                color:
                  line.kind === 'command'
                    ? '#F8FAFC'
                    : line.kind === 'accent'
                      ? '#34D399'
                      : line.kind === 'error'
                        ? '#F87171'
                        : '#CBD5E1',
              }}
            >
              {line.text}
            </pre>
          ))}

          {/* Active Prompt */}
          <div className="flex items-center gap-2 pt-2">
            <span className="shrink-0 font-semibold" style={{ color: '#34D399' }}>
              sameer@aws-cloud:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Terminal command input"
              placeholder="type a command..."
              className="w-full bg-transparent text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none font-mono-code"
            />
          </div>
        </div>
      </div>

      {/* Clickable Quick Commands */}
      <div className="space-y-2.5">
        <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          Quick commands
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="theme-btn-secondary font-mono-code px-3 py-1.5 text-xs whitespace-nowrap cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
