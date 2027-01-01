'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface GalleryModalProps {
  project: Project | null;
  onClose: () => void;
  onOrder: (appName: string) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ project, onClose, onOrder }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hasGallery && !dialog.open) {
      dialog.showModal();
    } else if (!hasGallery && dialog.open) {
      dialog.close();
    }
  }, [hasGallery]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !hasGallery) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [hasGallery]);

  useEffect(() => {
    if (!hasGallery) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasGallery, handlePrev, handleNext]);

  const currentImage = gallery[activeIndex] ?? gallery[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="gallery-modal-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="bg-bg border border-line rounded-3xl max-w-4xl w-[calc(100%-2rem)] p-0 shadow-card-hover text-left text-ink m-auto max-h-[90dvh] overflow-auto"
    >
      {project && hasGallery && (
        <div className="p-5 sm:p-6 flex flex-col max-h-[90dvh]">
          <div className="flex items-center justify-between pb-4 border-b border-line mb-4 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {project.appLogo && (
                <img
                  src={project.appLogo}
                  alt=""
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain rounded-lg border border-line bg-bg-raised p-0.5 flex-shrink-0"
                />
              )}
              <div>
                <h1
                  id="gallery-modal-title"
                  className="font-display font-semibold text-base sm:text-lg text-ink leading-tight"
                >
                  {project.title}
                </h1>
                <p className="text-xs text-muted">
                  Screenshot {activeIndex + 1} of {gallery.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              className="w-10 h-10 rounded-full hover:bg-bg-sunken text-muted hover:text-ink flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
              aria-label="Close gallery"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-hidden rounded-2xl flex items-center justify-center bg-bg-sunken border border-line mb-4 p-2 relative min-h-[260px] max-h-[500px]">
            <img
              src={currentImage}
              alt={`${project.title} screenshot ${activeIndex + 1}`}
              width={1200}
              height={675}
              className="max-w-full max-h-[480px] w-auto h-auto object-contain rounded-lg"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-line bg-bg/95 text-ink hover:shadow-card flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-line bg-bg/95 text-ink hover:shadow-card flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-2">
            {gallery.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                aria-pressed={activeIndex === idx}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${
                  activeIndex === idx ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  width={64}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-2">
            <span className="text-xs text-muted">
              Use arrow keys to browse &middot; Press Esc to close
            </span>
            <button
              type="button"
              onClick={() => {
                const title = project.title;
                dialogRef.current?.close();
                onOrder(title);
              }}
              className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Build something similar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
