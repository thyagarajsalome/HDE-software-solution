'use client';

import React, { useState, useEffect, useRef } from 'react';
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

export default function Home() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const themeInitializedRef = useRef(false);
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [orderDescription, setOrderDescription] = useState<string>('');
  const [orderAppType, setOrderAppType] = useState<string>('');
  const [orderScopes, setOrderScopes] = useState<string[]>([]);
  const [orderRequestKey, setOrderRequestKey] = useState<number>(0);

  // Sync initial React state from the DOM class already applied by layout.tsx's head script
  useEffect(() => {
    const isDomDark = document.documentElement.classList.contains('dark');
    setIsDark(isDomDark);
    themeInitializedRef.current = true;
  }, []);

  useEffect(() => {
    if (!themeInitializedRef.current) return;
    const root = document.documentElement;
    try {
      if (isDark) {
        root.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('hde-theme', 'dark');
      } else {
        root.classList.remove('dark');
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('hde-theme', 'light');
      }
    } catch {}
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const scrollToOrder = () => {
    const orderSection = document.getElementById('order');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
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
        <main>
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
