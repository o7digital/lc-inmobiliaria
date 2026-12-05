"use client";

import { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import { CmsText, CmsBackground } from "@/components/studio/SiteContent";
import DropdownOne from "@/components/search-dropdown/home-dropdown/DropdownOne";
import { SiteLocale } from "@/types/siteLocale";
import styles from "./hero.module.css";

const copy: Record<SiteLocale, { subtitle: string; gallery: string; ambience: string; previous: string; next: string; pause: string; play: string; slide: string }> = {
  es: { subtitle: "Encuentra la casa de tus sueños con nosotros.", gallery: "Propiedades e inspiración", ambience: "Imagen de ambiente creada con IA", previous: "Foto anterior", next: "Foto siguiente", pause: "Pausar fotos", play: "Reproducir fotos", slide: "Ver foto" },
  en: { subtitle: "Find the home of your dreams with us.", gallery: "Properties and inspiration", ambience: "AI-generated atmosphere image", previous: "Previous photo", next: "Next photo", pause: "Pause photos", play: "Play photos", slide: "View photo" },
  fr: { subtitle: "Trouvez la maison de vos rêves avec nous.", gallery: "Biens et inspiration", ambience: "Image d’ambiance créée avec l’IA", previous: "Photo précédente", next: "Photo suivante", pause: "Mettre les photos en pause", play: "Faire défiler les photos", slide: "Voir la photo" },
  it: { subtitle: "Trova la casa dei tuoi sogni con noi.", gallery: "Immobili e ispirazione", ambience: "Immagine d’atmosfera creata con IA", previous: "Foto precedente", next: "Foto successiva", pause: "Metti in pausa le foto", play: "Avvia le foto", slide: "Vedi foto" },
  de: { subtitle: "Finden Sie mit uns Ihr Traumhaus.", gallery: "Immobilien und Inspiration", ambience: "Mit KI erstelltes Stimmungsbild", previous: "Vorheriges Foto", next: "Nächstes Foto", pause: "Fotos pausieren", play: "Fotos abspielen", slide: "Foto ansehen" },
  pt: { subtitle: "Encontre a casa dos seus sonhos conosco.", gallery: "Imóveis e inspiração", ambience: "Imagem de ambiente criada com IA", previous: "Foto anterior", next: "Próxima foto", pause: "Pausar fotos", play: "Reproduzir fotos", slide: "Ver foto" },
  ru: { subtitle: "Найдите дом своей мечты вместе с нами.", gallery: "Недвижимость и вдохновение", ambience: "Изображение для вдохновения, созданное ИИ", previous: "Предыдущее фото", next: "Следующее фото", pause: "Приостановить показ фото", play: "Начать показ фото", slide: "Посмотреть фото" },
};

const photos = [
  { key: "home.hero.image-1", src: "/slider/hero-jardin-v2.webp", position: "50% 55%" },
  { key: "home.hero.image-2", src: "/api/studio-media/80c740e7-8d3c-4415-b17c-0b65d251dc1c", position: "50% 52%" },
  { key: "home.hero.image-3", src: "/api/studio-media/a5cb7c2c-af8e-41a0-a49c-d879b9d63766", position: "50% 55%" },
];

const Hero = ({ locale = "es" }: { locale?: SiteLocale }) => {
  const t = copy[locale];
  const slider = useRef<Slider>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const captions = [t.ambience, "Jardines de San Mateo · Naucalpan", "Rincón de Echegaray · Naucalpan"];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReducedMotion(media.matches); setPlaying(!media.matches); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (playing) slider.current?.slickPlay();
    else slider.current?.slickPause();
  }, [playing]);

  return (
    <section className={`hero-banner-eight z-1 position-relative overflow-hidden ${styles.hero}`} aria-label={t.gallery} aria-roledescription="carousel">
      <Slider ref={slider} dots={false} arrows={false} slidesToShow={1} slidesToScroll={1} fade autoplay={playing} autoplaySpeed={7000} speed={reducedMotion ? 0 : 1100} pauseOnHover pauseOnFocus afterChange={setCurrent} className="hero-slider-one m0">
        {photos.map((photo, index) => <div className="item m0" key={photo.key}>
          <CmsBackground contentKey={photo.key} priority={index === 0} className="hero-img" src={photo.src} imagePosition={photo.position} sizes="(max-width: 767px) 1500px, 100vw" />
        </div>)}
      </Slider>

      <div className="container position-relative z-2">
        <div className="row">
          <div className="col-xl-10 col-lg-11 m-auto">
            <h1 className={`hero-heading text-white text-center ${styles.heading}`}>
              <CmsText contentKey="home.hero.title">LC INMOBILIARIA</CmsText>
            </h1>
            <p className={`text-white text-center ${styles.subtitle}`}>
              <CmsText contentKey="components.homes.home-eight.Hero.1">{t.subtitle}</CmsText>
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-xxl-10 m-auto">
            <div className="search-wrapper-one layout-one position-relative">
              <div className="bg-wrapper"><DropdownOne style={true} locale={locale} /></div>
            </div>
          </div>
        </div>
      </div>

      <div className={`container position-absolute z-2 ${styles.footer}`}>
        <div className={styles.caption}>
          <span className={styles.captionLine} aria-hidden="true" />
          {captions.map((caption, index) => <span hidden={current !== index} key={index}>
            <CmsText contentKey={`home.hero.caption-${index + 1}`}>{caption}</CmsText>
          </span>)}
        </div>
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} aria-label={t.previous} onClick={() => slider.current?.slickPrev()}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.5" /></svg></button>
          <div className={styles.dots}>{captions.map((caption, index) => <button type="button" key={index} aria-label={`${t.slide} ${index + 1}: ${caption}`} aria-current={current === index ? "true" : undefined} onClick={() => slider.current?.slickGoTo(index)}><span /></button>)}</div>
          <button type="button" className={styles.arrow} aria-label={t.next} onClick={() => slider.current?.slickNext()}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" /></svg></button>
          <span className={styles.count}>{String(current + 1).padStart(2, "0")}<span> / 03</span></span>
          <button type="button" className={styles.pause} aria-label={playing ? t.pause : t.play} onClick={() => setPlaying(value => !value)}><svg viewBox="0 0 20 20" fill="none" aria-hidden="true">{playing ? <path d="M7 5v10M13 5v10" stroke="currentColor" strokeWidth="2" /> : <path d="m7 5 8 5-8 5V5Z" fill="currentColor" />}</svg></button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
