'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LiveProduction } from '@/components/LiveProduction';
import { Services } from '@/components/Services';
import { Projects } from '@/components/Projects';
import { Process } from '@/components/Process';
import { Philosophy } from '@/components/Philosophy';
import { TeamAbout } from '@/components/TeamAbout';
import { TrustAndFaq } from '@/components/TrustAndFaq';
import { OrderConfigurator } from '@/components/OrderConfigurator';
import { GalleryModal } from '@/components/GalleryModal';
import { Footer } from '@/components/Footer';
import { Project, ServiceItem, EngagementPackage } from '@/types';

const SERVICE_TO_ORDER_MAP: Record<string, { appType?: string; scopes?: string[] }> = {
  'web-saas': { appType: 'Full Stack SaaS' },
  'backend-api': { appType: 'Backend & APIs', scopes: ['API & 3rd Party Integrations'] },
  'ai-integration': { appType: 'AI Integration' },
  'mobile-apps': { appType: 'Mobile App' },
  'desktop-apps': { appType: 'Desktop & CAD' },
  'lifecycle-support': {
    appType: 'CLI & DevOps',
    scopes: [
      'Bug Fixing & Performance Optimization',
      'Cloud Hosting & Maintenance (24/7)',
    ],
  },
};

function applyColorScheme(stored: 'light' | 'dark' | null, systemPrefersDark: boolean): boolean {
  const effectiveDark = stored ? stored === 'dark' : systemPrefersDark;
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');

  if (meta) {
    meta.setAttribute('content', stored ?? 'light dark');
  }
  root.classList.toggle('dark', effectiveDark);
  root.setAttribute('data-theme', effectiveDark ? 'dark' : 'light');
  return effectiveDark;
}

export default function Home() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [orderDescription, setOrderDescription] = useState<string>('');
  const [orderAppType, setOrderAppType] = useState<string>('');
  const [orderScopes, setOrderScopes] = useState<string[]>([]);
  const [orderRequestKey, setOrderRequestKey] = useState<number>(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const syncFromStorageAndSystem = () => {
      let stored: 'light' | 'dark' | null = null;
      try {
        const raw = localStorage.getItem('color-scheme') || localStorage.getItem('hde-theme');
        if (raw === 'light' || raw === 'dark') stored = raw;
      } catch {}
      setIsDark(applyColorScheme(stored, media.matches));
    };

    syncFromStorageAndSystem();

    const handleSystemChange = () => {
      syncFromStorageAndSystem();
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' || e.key === 'hde-theme') {
        syncFromStorageAndSystem();
      }
    };

    media.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      media.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextDark = !isDark;
    const targetScheme: 'light' | 'dark' = nextDark ? 'dark' : 'light';
    const matchesSystem = nextDark === systemPrefersDark;

    const stored: 'light' | 'dark' | null = matchesSystem ? null : targetScheme;
    try {
      localStorage.removeItem('hde-theme');
      if (stored) {
        localStorage.setItem('color-scheme', stored);
      } else {
        localStorage.removeItem('color-scheme');
      }
    } catch {}

    setIsDark(applyColorScheme(stored, systemPrefersDark));
  }, [isDark]);

  const scrollToOrder = () => {
    const orderSection = document.getElementById('order');
    if (orderSection) {
      orderSection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }
  };

  const handleOrderApp = (appName: string) => {
    setOrderDescription(
      `I'd like to build something similar to "${appName}". Here's what I need:\n`
    );
    setOrderRequestKey((k) => k + 1);
    scrollToOrder();
  };

  const handleSelectService = (service: ServiceItem) => {
    const mapped = SERVICE_TO_ORDER_MAP[service.id];
    if (mapped?.appType) {
      setOrderAppType(mapped.appType);
    }
    setOrderScopes(mapped?.scopes ?? []);
    setOrderDescription(
      `I'm interested in "${service.title}". Here's a quick summary of my project:\n`
    );
    setOrderRequestKey((k) => k + 1);
    scrollToOrder();
  };

  const handleSelectPackage = (pkg: EngagementPackage) => {
    if (pkg.appType) {
      setOrderAppType(pkg.appType);
    }
    setOrderScopes(pkg.scopes);
    setOrderDescription(
      `I'm interested in "${pkg.title}". Here's a quick summary of what I need:\n`
    );
    setOrderRequestKey((k) => k + 1);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen bg-bg text-ink font-sans transition-colors duration-150">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <LiveProduction />
        <Services onSelectService={handleSelectService} />
        <Projects onOpenGallery={setGalleryProject} onOrderApp={handleOrderApp} />
        <Process />
        <Philosophy />
        <TeamAbout />
        <TrustAndFaq onSelectPackage={handleSelectPackage} />
        <OrderConfigurator
          initialDescription={orderDescription}
          initialAppType={orderAppType}
          initialScopes={orderScopes}
          requestKey={orderRequestKey}
        />
      </main>

      <Footer />

      <GalleryModal
        project={galleryProject}
        onClose={() => setGalleryProject(null)}
        onOrder={handleOrderApp}
      />
    </div>
  );
}
