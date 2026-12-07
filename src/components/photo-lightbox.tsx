"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ViewedPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const controlClass =
  "min-h-11 rounded-sm px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-white";

export default function PhotoLightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [photo, setPhoto] = useState<ViewedPhoto | null>(null);
  const [fullSize, setFullSize] = useState(false);

  useEffect(() => {
    function openPhoto(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest<HTMLAnchorElement>("a[data-view-photo]");
      const modal = dialog.current;
      if (!link || !modal?.showModal || modal.open) return;

      event.preventDefault();
      opener.current = link;
      setPhoto({
        src: link.href,
        alt: link.querySelector("img")?.alt ?? "",
        width: Number(link.dataset.width),
        height: Number(link.dataset.height),
      });
      setFullSize(false);
      modal.showModal();
    }

    document.addEventListener("click", openPhoto);
    return () => document.removeEventListener("click", openPhoto);
  }, []);

  function closePhoto() {
    if (dialog.current?.open) return;
    setPhoto(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  const fittedWidth = photo
    ? `min(${photo.width}px, calc((100dvh - 5rem) * ${photo.width / photo.height}))`
    : undefined;

  return (
    <dialog
      ref={dialog}
      aria-label="Преглед на фотографија"
      closedby="any"
      onClose={closePhoto}
      style={{ width: fittedWidth }}
      className="photo-lightbox fixed inset-0 m-auto min-w-[min(17rem,calc(100%-1.5rem))] max-w-[min(72rem,calc(100%-1.5rem))] overflow-hidden rounded-sm bg-navy-deep text-white backdrop:bg-navy-deep/85"
    >
      <form
        method="dialog"
        className="flex flex-row-reverse justify-between border-b border-white/15 p-1"
      >
        <button className={controlClass} type="submit">
          Затвори
        </button>
        <button
          className={`${controlClass} aria-pressed:bg-white/20`}
          type="button"
          aria-pressed={fullSize}
          onClick={() => setFullSize((current) => !current)}
        >
          Целосна големина
        </button>
      </form>
      <div
        className="max-h-[calc(100dvh-5rem)] overflow-auto overscroll-contain focus-visible:-outline-offset-3 focus-visible:outline-white"
        role="region"
        aria-label="Фотографија"
        tabIndex={fullSize ? 0 : undefined}
      >
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="eager"
            unoptimized
            className={`mx-auto h-auto w-auto ${fullSize ? "max-w-none" : "max-h-[calc(100dvh-5rem)] max-w-full object-contain"}`}
          />
        )}
      </div>
    </dialog>
  );
}
