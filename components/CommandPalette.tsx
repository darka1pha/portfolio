'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react';
import { PROJECTS } from '@/lib/constants/projects';
import { PERSONAL_INFO } from '@/lib/constants/navigation';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Quick Actions' | 'Projects';
  label: string;
  subtitle?: string;
  keywords?: string;
  icon: React.ElementType;
  external?: boolean;
  onSelect: () => void;
}

export const OPEN_COMMAND_PALETTE_EVENT = 'open-command-palette';

export default function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    setIsOpen(true);
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closePalette();
      }
    };

    const handleCustomOpen = () => openPalette();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleCustomOpen);
    };
  }, [isOpen, closePalette, openPalette]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const navigate = (href: string) => {
      closePalette();
      router.push(href);
    };

    const openExternal = (url: string) => {
      closePalette();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Navigation',
        label: 'Home',
        subtitle: 'Hero, featured works & skills overview',
        icon: Home,
        onSelect: () => navigate('/'),
      },
      {
        id: 'nav-works',
        group: 'Navigation',
        label: 'Works Archive',
        subtitle: `Browse all ${PROJECTS.length} production projects`,
        icon: FolderGit2,
        onSelect: () => navigate('/works'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About & Experience',
        subtitle: 'Career timeline, education & principles',
        icon: User,
        onSelect: () => navigate('/about'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact',
        subtitle: 'Send a direct message or inquiry',
        icon: Mail,
        onSelect: () => navigate('/contact'),
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email Copied to Clipboard!' : 'Copy Email Address',
        subtitle: PERSONAL_INFO.email,
        keywords: 'email mail contact copy',
        icon: copiedEmail ? Check : Copy,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(PERSONAL_INFO.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              closePalette();
            }, 700);
          } catch {
            window.location.href = `mailto:${PERSONAL_INFO.email}`;
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'View Resume / LinkedIn',
        subtitle: 'Professional profile & credentials',
        keywords: 'cv resume linkedin hire',
        icon: FileText,
        external: true,
        onSelect: () => openExternal(PERSONAL_INFO.resumeUrl),
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub (@darka1pha)',
        subtitle: 'Open-source repositories & code',
        keywords: 'github git source code',
        icon: Github,
        external: true,
        onSelect: () => openExternal('https://github.com/darka1pha'),
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Connect on LinkedIn',
        subtitle: 'abolfazl-omrani',
        keywords: 'linkedin social network',
        icon: Linkedin,
        external: true,
        onSelect: () =>
          openExternal('https://www.linkedin.com/in/abolfazl-omrani-3324b1202/'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.slug}`,
      group: 'Projects',
      label: project.title,
      subtitle: `${project.category} — ${project.tagline}`,
      keywords: `${project.domain} ${project.tags.join(' ')}`,
      icon: FolderGit2,
      onSelect: () => navigate(`/works/${project.slug}`),
    }));

    return [...navItems, ...actionItems, ...projectItems];
  }, [closePalette, copiedEmail, router]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (filteredItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredItems[activeIndex]?.onSelect();
    }
  };

  const groups: Array<CommandItem['group']> = [
    'Navigation',
    'Quick Actions',
    'Projects',
  ];

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          role='dialog'
          aria-modal='true'
          aria-label='Command Palette'
          className='fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4'
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleListKeyDown}
            className='w-full max-w-xl rounded-2xl glass-panel bg-zinc-950/95 border border-white/15 shadow-2xl overflow-hidden'
          >
            {/* Search Input Header */}
            <div className='flex items-center gap-3 px-4 py-3.5 border-b border-white/10'>
              <Search size={17} className='text-teal-400 shrink-0' />
              <input
                ref={inputRef}
                type='text'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Jump to project, page, or action...'
                aria-label='Search commands'
                className='flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none'
              />
              {query ? (
                <button
                  type='button'
                  onClick={() => setQuery('')}
                  aria-label='Clear query'
                  className='p-1 rounded-md text-zinc-400 hover:text-white'
                >
                  <X size={14} />
                </button>
              ) : (
                <kbd className='px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400'>
                  ESC
                </kbd>
              )}
            </div>

            {/* Results List */}
            <div className='max-h-[380px] overflow-y-auto p-2 space-y-3'>
              {filteredItems.length === 0 ? (
                <div className='py-10 text-center text-xs text-zinc-500'>
                  No matching pages, actions, or projects for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filteredItems.filter(
                    (i) => i.group === group
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group}>
                      <div className='px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-zinc-500'>
                        {group}
                      </div>
                      <div className='space-y-0.5'>
                        {groupItems.map((item) => {
                          runningIndex += 1;
                          const itemIndex = runningIndex;
                          const isActive = itemIndex === activeIndex;
                          const Icon = item.icon;

                          return (
                            <button
                              key={item.id}
                              type='button'
                              onMouseEnter={() => setActiveIndex(itemIndex)}
                              onClick={item.onSelect}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                                isActive
                                  ? 'bg-teal-500/15 text-white border border-teal-500/30'
                                  : 'text-zinc-300 border border-transparent hover:bg-white/5'
                              }`}
                            >
                              <div className='flex items-center gap-3 min-w-0'>
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                    isActive
                                      ? 'bg-teal-500/20 text-teal-300'
                                      : 'bg-white/5 text-zinc-400'
                                  }`}
                                >
                                  <Icon size={15} />
                                </div>
                                <div className='min-w-0'>
                                  <div className='text-xs sm:text-sm font-semibold truncate'>
                                    {item.label}
                                  </div>
                                  {item.subtitle && (
                                    <div className='text-[11px] text-zinc-500 truncate'>
                                      {item.subtitle}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {item.external ? (
                                <ArrowUpRight
                                  size={14}
                                  className={
                                    isActive ? 'text-teal-400' : 'text-zinc-600'
                                  }
                                />
                              ) : (
                                <ArrowRight
                                  size={14}
                                  className={
                                    isActive ? 'text-teal-400' : 'text-zinc-600'
                                  }
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className='px-4 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] font-mono text-zinc-500'>
              <div className='flex items-center gap-3'>
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
