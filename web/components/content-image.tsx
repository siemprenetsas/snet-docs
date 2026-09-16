'use client';

import { Images, Minus, Plus, X } from 'lucide-react';
import type { ComponentProps, ReactNode, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.25;

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(value.toFixed(2))));
}

function ImageDialogFrame({
  title,
  onClose,
  children,
  zoom,
  onZoomIn,
  onZoomOut,
  stageRef,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="sinai-image-dialog" onClick={(event) => event.stopPropagation()}>
      <header className="sinai-image-dialog-header">
        <div className="sinai-image-dialog-title">
          <Images aria-hidden="true" />
          <div>
            <p>Vista ampliada</p>
            <h2>{title}</h2>
          </div>
        </div>
        <div className="sinai-image-dialog-actions">
          <button
            type="button"
            onClick={onZoomOut}
            className="sinai-image-dialog-nav"
            aria-label="Alejar"
            disabled={zoom <= MIN_ZOOM}
          >
            <Minus aria-hidden="true" />
          </button>
          <span className="sinai-image-dialog-progress" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            className="sinai-image-dialog-nav"
            aria-label="Acercar"
            disabled={zoom >= MAX_ZOOM}
          >
            <Plus aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="sinai-image-dialog-close"
            aria-label="Cerrar visor de imágenes"
          >
            <X aria-hidden="true" />
          </button>
        </div>
      </header>
      <div ref={stageRef} className="sinai-image-dialog-stage">{children}</div>
    </div>
  );
}

function ImageDialog({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);

  const zoomIn = () => setZoom((value) => clampZoom(value + ZOOM_STEP));
  const zoomOut = () => setZoom((value) => clampZoom(value - ZOOM_STEP));

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: globalThis.WheelEvent) => {
      event.preventDefault();
      setZoom((value) => clampZoom(value + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP)));
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Imagen ampliada'}
      className="sinai-image-dialog-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <ImageDialogFrame
        title={alt || 'Captura de la guía'}
        onClose={onClose}
        zoom={zoom}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        stageRef={stageRef}
      >
        <img
          src={src}
          alt={alt}
          className="sinai-image-dialog-image"
          data-image-modal-managed
          style={{ transform: `scale(${zoom})` }}
        />
      </ImageDialogFrame>
    </div>
  );
}

export function ContentImage({ alt = '', className, onClick, onKeyDown, src, ...props }: ComponentProps<'img'>) {
  const [open, setOpen] = useState(false);
  const imageSrc = typeof src === 'string' ? src : '';

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const openModal = () => setOpen(true);

  return (
    <>
      <img
        {...props}
        src={imageSrc}
        alt={alt}
        data-image-modal-managed
        role="button"
        tabIndex={0}
        className={`cursor-zoom-in ${className ?? ''}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onClick?.(event);
          openModal();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openModal();
          }
        }}
      />
      {open && <ImageDialog src={imageSrc} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}

export function ContentImageTrigger({
  src,
  alt,
}: {
  src: string;
  alt: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeModal = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="snet-guide-preview not-prose"
        aria-label={`Ampliar captura: ${alt}`}
      >
        <span className="snet-guide-preview-frame" aria-hidden="true">
          <img src={src} alt="" data-image-modal-managed />
        </span>
        <span className="snet-guide-preview-caption">Vista previa</span>
      </button>
      {open && <ImageDialog src={src} alt={alt} onClose={closeModal} />}
    </>
  );
}
