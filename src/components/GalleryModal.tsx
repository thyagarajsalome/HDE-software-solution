'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface GalleryModalProps {
  project: Project | null;
  onClose: () => void;
  onOrder: (appName: string) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ project, onClose, onOrder }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const gallery = project?.gallery ?? [];
  const hasGallery = Boolean(project && gallery.length > 0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  const handlePrev = useCallback(() => {
    if (gallery.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  const handleNext = useCallback(() => {
    if (gallery.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    if (!hasGallery) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasGallery, onClose, handlePrev, handleNext]);

  if (!project || !hasGallery) return null;

  const currentImage = gallery[activeIndex] ?? gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot gallery`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-bg border border-line max-w-4xl w-full p-6 relative shadow-2xl flex flex-col max-h-[90vh] text-left"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-line mb-4">
          <div className="flex items-center gap-3">
            {project.appLogo && (
              <img
                src={project.appLogo}
                alt={project.title}
                className="w-7 h-7 object-contain rounded-sm border border-line bg-bg-raised p-0.5"
              />
            )}
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              [ GALLERY // {project.title} ] &mdash; {String(activeIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-line text-muted hover:text-ink flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Display Image with Prev/Next controls */}
        <div className="flex-1 overflow-hidden flex items-center justify-center bg-bg-sunken border border-line mb-4 p-2 relative min-h-[300px] max-h-[520px]">
          <img
            src={currentImage}
            alt={`${project.title} preview ${activeIndex + 1}`}
            className="max-w-full max-h-[500px] object-contain"
          />

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 border border-line bg-bg/90 text-ink hover:border-line-strong flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 border border-line bg-bg/90 text-ink hover:border-line-strong flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        <div className="flex items-center gap-2 overflow-x-auto py-2">
          {gallery.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View screenshot ${idx + 1}`}
              className={`w-16 h-12 overflow-hidden border transition-colors cursor-pointer flex-shrink-0 ${
                activeIndex === idx ? 'border-ink' : 'border-line opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Use &larr;/&rarr; keys to browse &bull; Esc to close
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOrder(project.title);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-invert-bg text-invert-fg font-mono uppercase text-[11px] tracking-[0.14em] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Request Custom CAD / Desktop Tool</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
