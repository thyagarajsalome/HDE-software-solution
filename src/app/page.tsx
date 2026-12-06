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
import { OrderConfigurator } from '@/components/OrderConfigurator';
import { GalleryModal } from '@/components/GalleryModal';
import { Footer } from '@/components/Footer';
import { Project, ServiceItem } from '@/types';

const SERVICE_TO_ORDER_MAP: Record<string, { appType?: string; scopes?: string[] }> = {
  frontend: { appType: 'Frontend Web App' },
  backend: { appType: 'Backend & APIs' },
  fullstack: { appType: 'Full Stack SaaS' },
  'custom-software': { appType: 'Custom Software' },
  'ai-integration': { appType: 'AI Integration' },
  'api-integration': { appType: 'API Gateway', scopes: ['API & 3rd Party Integrations'] },
  'mobile-apps': { appType: 'Mobile App' },
  'desktop-apps': { appType: 'Desktop & CAD' },
  'cli-tools': { appType: 'CLI & DevOps' },
  'lifecycle-support': {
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
  const [isDark, setIsDark] = useState<boolean>(true);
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

    let stored: 'light' | 'dark' | null = matchesSystem ? null : targetScheme;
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
      `I am interested in ordering a customized application inspired by "${appName}". Here are my technical requirements:\n`
    );
    setOrderRequestKey((k) => k + 1);
    scrollToOrder();
  };

  const handleSelectService = (service: ServiceItem) => {
    const mapped = SERVICE_TO_ORDER_MAP[service.id];
    if (mapped?.appType) {
      setOrderAppType(mapped.appType);
    }
    if (mapped?.scopes) {
      setOrderScopes(mapped.scopes);
    } else {
      setOrderScopes([]);
    }
    setOrderDescription(
      `I need tailored engineering services for "${service.title}". Here is an overview of what we are aiming to achieve:\n`
    );
    setOrderRequestKey((k) => k + 1);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-invert-bg selection:text-invert-fg font-sans transition-colors duration-150 relative">
      {/* Precision hairline outer boundary grid */}
      <div className="max-w-[1440px] mx-auto border-x border-line relative min-h-screen">
        {/* Top Navbar */}
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        {/* Main Content Sections */}
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <LiveProduction />
          <Services onSelectService={handleSelectService} />
          <Projects onOpenGallery={setGalleryProject} onOrderApp={handleOrderApp} />
          <Process />
          <Philosophy />
          <TeamAbout />
          <OrderConfigurator
            initialDescription={orderDescription}
            initialAppType={orderAppType}
            initialScopes={orderScopes}
            requestKey={orderRequestKey}
          />
        </main>

        {/* Studio Footer */}
        <Footer />
      </div>

      {/* Interactive Screenshot Gallery Modal */}
      <GalleryModal
        project={galleryProject}
        onClose={() => setGalleryProject(null)}
        onOrder={handleOrderApp}
      />
    </div>
  );
}
