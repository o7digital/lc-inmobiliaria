"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SiteLocale } from "@/types/siteLocale";
import { PropertyIcon } from "./PropertyIcon";
import styles from "./property.module.css";

export type GalleryItem = { url: string; alt?: string | null };
const labels = {
  es: { photos: "fotos", view: "Ver todas las fotos", close: "Cerrar galería", previous: "Foto anterior", next: "Foto siguiente", photo: "Foto" },
  en: { photos: "photos", view: "View all photos", close: "Close gallery", previous: "Previous photo", next: "Next photo", photo: "Photo" },
  pt: {
    "photos": "fotos",
    "view": "Ver todas as fotos",
    "close": "Fechar galeria",
    "previous": "Foto anterior",
    "next": "Próxima foto",
    "photo": "Foto"
  },
  ru: {
    "photos": "фотографии",
    "view": "Все фотографии",
    "close": "Закрыть галерею",
    "previous": "Предыдущее фото",
    "next": "Следующее фото",
    "photo": "Фото"
  },
  fr: { photos: "photos", view: "Voir toutes les photos", close: "Fermer la galerie", previous: "Photo précédente", next: "Photo suivante", photo: "Photo" },
  it: { photos: "foto", view: "Vedi tutte le foto", close: "Chiudi galleria", previous: "Foto precedente", next: "Foto successiva", photo: "Foto" },
  de: { photos: "Fotos", view: "Alle Fotos ansehen", close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", photo: "Foto" },
};

export function PropertyGallery({ images, title, locale }: { images: GalleryItem[]; title: string; locale: SiteLocale }) {
  const copy = labels[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!count) return null;
  const show = (index: number) => { setActive(index); setOpen(true); };
  const move = (offset: number) => setActive(index => (index + offset + count) % count);

  return (
    <>
      <div className={styles.gallery} data-single={count < 3}>
        {images.slice(0, count > 2 ? 3 : 1).map((image, index) => (
          <button type="button" key={image.url} className={styles.galleryPhoto} onClick={() => show(index)} aria-label={copy.view + " · " + (index + 1) + " / " + count}>
            <Image src={image.url} alt={image.alt || title + " · " + (index + 1)} width={index === 0 ? 1200 : 600} height={index === 0 ? 850 : 400} priority={index === 0} sizes={index === 0 ? "(max-width: 767px) 100vw, 65vw" : "(max-width: 767px) 50vw, 35vw"} />
          </button>
        ))}
        <button type="button" className={styles.galleryCount} onClick={() => show(0)}><PropertyIcon name="photos" /><span>{copy.view}</span><strong>{count}</strong></button>
      </div>

      <dialog ref={dialog} className={styles.lightbox + " lightbox-overlay"} aria-label={title + " · " + copy.photos} onClose={() => setOpen(false)} onKeyDown={event => {
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      }}>
        {open && <>
          <div className={styles.lightboxHeader}><span>{title}</span><span aria-live="polite">{active + 1} / {count}</span><button type="button" onClick={() => setOpen(false)} aria-label={copy.close} autoFocus><PropertyIcon name="close" /></button></div>
          <div className={styles.lightboxStage}>
            {count > 1 && <button type="button" onClick={() => move(-1)} aria-label={copy.previous}><PropertyIcon name="previous" /></button>}
            <Image src={images[active].url} alt={images[active].alt || title + " · " + (active + 1)} width={1600} height={1100} sizes="100vw" />
            {count > 1 && <button type="button" onClick={() => move(1)} aria-label={copy.next}><PropertyIcon name="next" /></button>}
          </div>
          <div className={styles.thumbnails}>
            {images.map((image, index) => <button key={image.url} type="button" onClick={() => setActive(index)} aria-label={copy.photo + " " + (index + 1)} aria-current={active === index ? "true" : undefined}>
              <Image src={image.url} alt="" width={100} height={72} sizes="100px" />
            </button>)}
          </div>
        </>}
      </dialog>
    </>
  );
}
