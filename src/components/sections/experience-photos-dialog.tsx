"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { ExperienceItem } from "@/types";
import { useLanguage } from "@/context/language-context";
import { EXPERIENCE_SECTION } from "@/data/experience";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

interface ExperiencePhotosDialogProps {
  experience: ExperienceItem;
}

export function ExperiencePhotosDialog({
  experience,
}: ExperiencePhotosDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const { language } = useLanguage();
  const section = EXPERIENCE_SECTION[language];
  const photos = experience.activityPhotos ?? [];

  const handlePrev = useCallback(() => {
    if (photos.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }, [photos.length]);

  const handleNext = useCallback(() => {
    if (photos.length === 0) return;
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }, [photos.length]);

  // Navigasi keyboard (panah kiri/kanan saat dialog terbuka)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  const activePhoto = photos[activeIndex];

  return (
    <div className="flex flex-col gap-3">
      {/* 1. Header Judul & Counter Bukti Foto Kegiatan */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Images
            className="text-primary size-4.5 shrink-0"
            aria-hidden="true"
          />
          <h4 className="text-foreground text-sm font-bold md:text-base">
            {section.dialogTitle}
          </h4>
        </div>
        {photos.length > 1 && (
          <span className="border-border bg-background text-foreground rounded-full border-2 px-3 py-0.5 text-xs font-bold shadow-[1px_1px_0_0_var(--border)]">
            {section.photoCounterText
              .replace("{current}", String(activeIndex + 1))
              .replace("{total}", String(photos.length))}
          </span>
        )}
      </div>

      {/* 2. Viewer Foto Utama Langsung pada Kartu */}
      {photos.length > 0 && activePhoto ? (
        <div className="border-border relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 bg-neutral-900 shadow-inner sm:aspect-[16/9]">
          <Image
            src={activePhoto.url}
            alt={activePhoto.caption || experience.company}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 896px"
            className="size-full object-contain select-none"
            loading="lazy"
          />

          {/* Tombol Navigasi Panah Kiri & Kanan */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={section.prevPhotoText}
                className="focus-visible:ring-primary absolute top-1/2 left-2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-white hover:bg-black/85 focus-visible:ring-2 focus-visible:outline-none active:scale-95 md:left-3"
              >
                <ChevronLeft className="size-5 sm:size-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={section.nextPhotoText}
                className="focus-visible:ring-primary absolute top-1/2 right-2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-white hover:bg-black/85 focus-visible:ring-2 focus-visible:outline-none active:scale-95 md:right-3"
              >
                <ChevronRight className="size-5 sm:size-6" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Tombol Perbesar Foto ke Dialog Layar Penuh */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger
              render={
                <button
                  type="button"
                  aria-label={section.fullscreenText}
                  className="focus-visible:ring-primary absolute top-2 right-2 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-white hover:bg-black/85 focus-visible:ring-2 focus-visible:outline-none active:scale-95 md:top-3 md:right-3"
                >
                  <Maximize2 className="size-5" aria-hidden="true" />
                </button>
              }
            />
            <DialogContent
              showCloseButton={false}
              className="border-border bg-card fixed top-1/2 left-1/2 z-50 flex h-[82vh] max-h-[90vh] w-[94vw] -translate-x-1/2 -translate-y-1/2 touch-manipulation flex-col overflow-hidden overscroll-none rounded-2xl border-2 p-3 shadow-[6px_6px_0_0_var(--border)] transition-all duration-200 outline-none select-none sm:w-[92vw] sm:p-5 md:h-[85vh] md:max-w-3xl md:p-6 lg:max-w-4xl"
            >
              {isOpen && (
                <div className="flex h-full w-full flex-1 flex-col overflow-hidden">
                  <div className="border-border/40 flex shrink-0 items-start justify-between gap-4 border-b pb-3 md:pb-4">
                    <DialogHeader className="min-w-0 flex-1 text-left">
                      <DialogTitle className="text-foreground text-base leading-snug font-semibold sm:text-lg md:text-xl md:font-bold">
                        {section.dialogTitle} - {experience.company}
                      </DialogTitle>
                      <DialogDescription className="text-muted-foreground mt-0.5 text-xs leading-relaxed md:text-sm">
                        {experience.role} • {experience.period}
                      </DialogDescription>
                    </DialogHeader>
                    <DialogClose
                      render={
                        <button
                          type="button"
                          aria-label={section.closeText}
                          className="border-border bg-background text-foreground hover:bg-muted focus-visible:ring-primary inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 shadow-[2px_2px_0_0_var(--border)] transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
                        >
                          <X className="size-5" aria-hidden="true" />
                        </button>
                      }
                    />
                  </div>

                  <div className="flex min-h-0 w-full flex-1 items-center justify-center pt-3 md:pt-4">
                    <div className="border-border relative flex size-full items-center justify-center overflow-hidden rounded-xl border-2 bg-neutral-900 shadow-inner">
                      <div className="relative flex size-full items-center justify-center p-2 sm:p-4">
                        <Image
                          src={activePhoto.url}
                          alt={activePhoto.caption || experience.company}
                          fill
                          sizes="(max-width: 1024px) 94vw, 1000px"
                          className="pointer-events-none size-full object-contain select-none"
                          priority
                        />
                      </div>

                      {photos.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label={section.prevPhotoText}
                            className="focus-visible:ring-primary absolute top-1/2 left-2 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-white hover:bg-black/85 focus-visible:ring-2 focus-visible:outline-none active:scale-95 md:left-4"
                          >
                            <ChevronLeft
                              className="size-6"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label={section.nextPhotoText}
                            className="focus-visible:ring-primary absolute top-1/2 right-2 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-white hover:bg-black/85 focus-visible:ring-2 focus-visible:outline-none active:scale-95 md:right-4"
                          >
                            <ChevronRight
                              className="size-6"
                              aria-hidden="true"
                            />
                          </button>
                        </>
                      )}

                      {photos.length > 1 && (
                        <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 md:bottom-4">
                          <div className="rounded-full border border-white/20 bg-black/75 px-3.5 py-1 text-xs font-bold tracking-wider text-white shadow-lg backdrop-blur-md md:px-4 md:text-sm">
                            {activeIndex + 1} / {photos.length}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      ) : (
        <div className="border-border bg-muted/20 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed py-8 text-center">
          <Images className="text-muted-foreground size-8" aria-hidden="true" />
          <p className="text-muted-foreground text-sm">
            {section.emptyPhotosText}
          </p>
        </div>
      )}

      {/* 3. Keterangan / Caption Foto Aktif */}
      {activePhoto?.caption && (
        <p className="text-muted-foreground text-justify text-xs leading-relaxed md:text-sm">
          {activePhoto.caption}
        </p>
      )}

      {/* 4. Baris Thumbnail Foto Kegiatan */}
      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pt-0.5 pb-1">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${section.photoCounterText.replace("{current}", String(index + 1)).replace("{total}", String(photos.length))}: ${photo.caption || photo.id}`}
              className={`border-border relative aspect-[4/3] h-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all sm:h-16 ${
                index === activeIndex
                  ? "border-primary ring-primary/40 scale-102 shadow-[2px_2px_0_0_var(--border)] ring-2"
                  : "hover:border-foreground/40 opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.url}
                alt={photo.caption || ""}
                fill
                sizes="80px"
                className="size-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
