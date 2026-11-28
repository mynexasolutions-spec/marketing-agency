'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { CASE_STUDIES, JOURNAL_ARTICLES } from '@/data/marketing-data';
import type { ActiveModalState, NavLinkItem, ThemeMode } from '@/types/site';

interface SiteContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isFullMenuOpen: boolean;
  setFullMenuOpen: (open: boolean) => void;
  activeModal: ActiveModalState;
  setActiveModal: (modal: ActiveModalState) => void;
  scrollToSection: (sectionId: string) => void;
  handleNavAction: (item: NavLinkItem, closeOverlays?: boolean) => void;
}

const THEME_EVENT = 'orisa-theme-change';

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  return 'dark';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'dark';
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isFullMenuOpen, setFullMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModalState>(null);

  const setTheme = useCallback((_next: ThemeMode) => {
    void _next;
    document.documentElement.setAttribute('data-bs-theme', 'dark');
    try {
      window.localStorage.setItem('theme', 'dark');
    } catch {
      // Ignore storage errors in private browsing
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme('dark');
  }, [setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', 'dark');
    try {
      window.localStorage.setItem('theme', 'dark');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const cleanId = sectionId.replace(/^\/?#/, '');
    if (!cleanId) {
      const smoother = ScrollSmoother.get();
      if (smoother) {
        smoother.scrollTo(0, true);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(cleanId);
    if (!target) return;

    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(target, true, 'top top');
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavAction = useCallback(
    (item: NavLinkItem, closeOverlays = true) => {
      if (closeOverlays) {
        setSidebarOpen(false);
        setFullMenuOpen(false);
        setSearchOpen(false);
      }

      if (item.action === 'theme-light' || item.action === 'theme-dark') {
        setTheme('dark');
      } else if (item.action === 'open-audit') {
        setActiveModal({ type: 'audit', source: item.label });
        return;
      } else if (item.action === 'open-case' && item.targetId) {
        const found = CASE_STUDIES.find((c) => c.id === item.targetId);
        if (found) {
          setActiveModal({ type: 'case-study', item: found });
          return;
        }
      } else if (item.action === 'open-article' && item.targetId) {
        const found = JOURNAL_ARTICLES.find((a) => a.id === item.targetId);
        if (found) {
          setActiveModal({ type: 'article', item: found });
          return;
        }
      }

      if (item.href.includes('#')) {
        const hashPart = item.href.split('#')[1] ?? '';
        scrollToSection(hashPart);
      }
    },
    [scrollToSection, setTheme],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeModal) {
        setActiveModal(null);
      } else if (isSearchOpen) {
        setSearchOpen(false);
      } else if (isSidebarOpen) {
        setSidebarOpen(false);
      } else if (isFullMenuOpen) {
        setFullMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, isSearchOpen, isSidebarOpen, isFullMenuOpen]);

  return (
    <SiteContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isSearchOpen,
        setSearchOpen,
        isSidebarOpen,
        setSidebarOpen,
        isFullMenuOpen,
        setFullMenuOpen,
        activeModal,
        setActiveModal,
        scrollToSection,
        handleNavAction,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside a SiteProvider');
  }
  return ctx;
}
