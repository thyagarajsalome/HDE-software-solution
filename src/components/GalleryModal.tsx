'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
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

  // Open/close native <dialog> via showModal() so top-layer, inert, Esc, and focus return work natively
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hasGallery && !dialog.open) {
      dialog.showModal();
    } else if (!hasGallery && dialog.open) {
      dialog.close();
    }
  }, [hasGallery]);

  // Fallback for browsers without native `closedby="any"` light dismiss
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

  // Arrow key navigation across gallery screenshots while dialog is open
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
      className="bg-bg border border-line max-w-4xl w-[calc(100%-2rem)] p-0 shadow-2xl text-left text-ink m-auto max-h-[90dvh] overflow-auto"
    >
      {project && hasGallery && (
        <div className="p-6 flex flex-col max-h-[90dvh]">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-line mb-4 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {project.appLogo && (
                <img
                  src={project.appLogo}
                  alt=""
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain rounded-sm border border-line bg-bg-raised p-0.5 flex-shrink-0"
                />
              )}
              <h1
                id="gallery-modal-title"
                className="font-mono text-xs uppercase tracking-[0.14em] text-muted truncate"
              >
                [ GALLERY // {project.title} ] &mdash; {String(activeIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              className="min-w-[36px] min-h-[36px] border border-line text-muted hover:text-ink flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Display Image with Prev/Next controls */}
          <div className="flex-1 overflow-hidden flex items-center justify-center bg-bg-sunken border border-line mb-4 p-2 relative min-h-[280px] max-h-[520px]">
            <img
              src={currentImage}
              alt={`${project.title} preview ${activeIndex + 1}`}
              width={1200}
              height={675}
              className="max-w-full max-h-[500px] w-auto h-auto object-contain"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] border border-line bg-bg/90 text-ink hover:border-line-strong flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] border border-line bg-bg/90 text-ink hover:border-line-strong flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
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
                aria-pressed={activeIndex === idx}
                className={`w-16 h-12 overflow-hidden border transition-colors cursor-pointer flex-shrink-0 ${
                  activeIndex === idx ? 'border-ink' : 'border-line opacity-60 hover:opacity-100'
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

          {/* Footer */}
          <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
              Use &larr;/&rarr; keys to browse &bull; Esc to close
            </span>
            <button
              type="button"
              onClick={() => {
                const title = project.title;
                dialogRef.current?.close();
                onOrder(title);
              }}
              className="inline-flex items-center gap-2 px-4 min-h-[40px] bg-invert-bg text-invert-fg font-mono uppercase text-[11px] tracking-[0.14em] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Request Custom CAD / Desktop Tool</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
