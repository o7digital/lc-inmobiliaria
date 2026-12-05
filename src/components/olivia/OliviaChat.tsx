"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { isPublicPage, localeFromPath, pagePaths } from "@/lib/seo/routes";
import { SiteLocale } from "@/types/siteLocale";
import { oliviaCopy } from "./copy";
import styles from "./olivia.module.css";

type Message = { role: "user" | "assistant"; content: string };
type Status = "checking" | "online" | "offline";

function Reply({ text }: { text: string }) {
  return <>{text.split(/(https?:\/\/[^\s<>]+)/g).map((part, index) => /^https?:\/\//.test(part)
    ? <a key={index} href={part.replace(/[).,;]+$/, "")} target="_blank" rel="noopener noreferrer">{part}</a>
    : part)}</>;
}

function Panel({ locale, pagePath }: { locale: SiteLocale; pagePath: string }) {
  const t = oliviaCopy[locale];
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("checking");
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [bannerHeight, setBannerHeight] = useState(0);
  const identity = useRef("");
  const conversation = useRef("");
  const busy = useRef(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const composer = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let banner: HTMLElement | null = null;
    const measure = () => setBannerHeight(banner?.getBoundingClientRect().height || 0);
    const resize = new ResizeObserver(measure);
    const attach = () => {
      const next = document.getElementById("lc-cookie-banner");
      if (next !== banner) {
        if (banner) resize.unobserve(banner);
        banner = next;
        if (banner) resize.observe(banner);
        measure();
      }
    };
    const changes = new MutationObserver(attach);
    changes.observe(document.body, { childList: true, subtree: true });
    attach();
    return () => { resize.disconnect(); changes.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const check = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/olivia/status", { cache: "no-store", signal: AbortSignal.timeout(7000) });
        const data = await response.json();
        if (active) setStatus(response.ok && data.available === true && data.clientCode === "lcinmobiliaria" && data.version === "3.6.0" ? "online" : "offline");
      } catch { if (active) setStatus("offline"); }
    };
    void check();
    const timer = window.setInterval(check, 60000);
    const offline = () => setStatus("offline");
    window.addEventListener("online", check);
    window.addEventListener("offline", offline);
    document.addEventListener("visibilitychange", check);
    return () => { active = false; clearInterval(timer); window.removeEventListener("online", check); window.removeEventListener("offline", offline); document.removeEventListener("visibilitychange", check); };
  }, [open]);

  useEffect(() => { if (open && !loading) composer.current?.focus(); }, [open, loading]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); launcher.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, [messages, loading, open]);

  function close() { setOpen(false); launcher.current?.focus(); }

  async function send(event: FormEvent) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || !consent || busy.current) return;
    busy.current = true;
    setLoading(true);
    setFailed(false);
    setDraft("");
    setMessages(previous => previous.at(-1)?.role === "user" && previous.at(-1)?.content === message ? previous : [...previous, { role: "user", content: message }]);
    if (!conversation.current) conversation.current = window.crypto.randomUUID();
    const session = async () => {
      const response = await fetch("/api/olivia/session", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || data.clientCode !== "lcinmobiliaria" || data.version !== "3.6.0" || typeof data.identity !== "string") throw Error("session");
      identity.current = data.identity;
    };
    const post = () => fetch("/api/olivia/chat", {
      method: "POST", headers: { "Content-Type": "application/json", "X-Olivia-Widget-Identity": identity.current },
      body: JSON.stringify({ message, language: locale, consent: true, conversationId: conversation.current, pagePath }), signal: AbortSignal.timeout(60000),
    });
    try {
      if (!identity.current) await session();
      let response = await post();
      if (response.status === 401) { await session(); response = await post(); }
      const data = await response.json();
      if (!response.ok || data.clientCode !== "lcinmobiliaria" || data.version !== "3.6.0" || typeof data.reply !== "string" || !data.reply.trim()) throw Error("reply");
      setMessages(previous => [...previous, { role: "assistant", content: data.reply }]);
      setStatus("online");
    } catch {
      setDraft(previous => previous || message);
      setFailed(true);
      setStatus("offline");
    } finally { busy.current = false; setLoading(false); }
  }

  return <aside className={`${styles.widget} ${open ? styles.expanded : ""}`} data-engine="olivia-v3.6" style={{ "--lc-olivia-bottom": `${Math.max(96, bannerHeight + 16)}px` } as CSSProperties}>
    {open && <section className={styles.panel} id="lc-olivia-panel" role="dialog" aria-labelledby="lc-olivia-title">
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">O</span>
        <div className={styles.heading}><div className={styles.titleRow}><h2 id="lc-olivia-title">Olivia IA</h2><span className={styles.version}>v3.6</span></div><p>{t.assistant}</p><div className={styles.status} role="status"><i data-status={status} />{t[status]}<span>· LC Inmobiliaria</span></div></div>
        <button type="button" className={styles.close} onClick={close} aria-label={t.close}>×</button>
      </header>
      <div className={styles.messages} ref={log} role="log" aria-live="polite" aria-relevant="additions text">
        <div className={styles.assistant}><span className={styles.author}>Olivia</span><p>{t.welcome}</p></div>
        {messages.map((message, index) => <div key={index} className={message.role === "user" ? styles.user : styles.assistant}><p><Reply text={message.content} /></p></div>)}
        {loading && <div className={styles.thinking} role="status"><span>● ● ●</span> {t.thinking}</div>}
        {failed && <p className={styles.error} role="alert">{t.error}</p>}
      </div>
      {!messages.length && <div className={styles.quick}>{t.quick.map(question => <button type="button" key={question} onClick={() => { setDraft(question); composer.current?.focus(); }}>{question}<span aria-hidden="true">↗</span></button>)}</div>}
      <form className={styles.form} onSubmit={send}>
        <label className={styles.consent}><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} /><span>{t.consent} <Link href={pagePaths.privacy[locale]} target="_blank" rel="noopener noreferrer">{t.privacy}</Link></span></label>
        <div className={styles.composer}><input ref={composer} value={draft} onChange={event => setDraft(event.target.value)} maxLength={4000} placeholder={t.placeholder} aria-label={t.placeholder} disabled={loading} autoComplete="off" /><button type="submit" disabled={!draft.trim() || !consent || loading} aria-label={t.send}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 14-7-4 14-3-5-7-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m12 14 7-9" stroke="currentColor" strokeWidth="1.6" /></svg></button></div>
        <a className={styles.contact} href="https://wa.me/5215541901756" target="_blank" rel="noopener noreferrer">{t.contact}<span aria-hidden="true"> ↗</span></a>
      </form>
    </section>}
    <button type="button" ref={launcher} className={styles.launcher} onClick={() => open ? close() : setOpen(true)} aria-label={open ? t.close : t.open} aria-expanded={open} aria-controls="lc-olivia-panel"><span className={styles.avatar} aria-hidden="true">O<span className={styles.sparkle}>✦</span></span><span><strong>Olivia IA</strong><small>{t.assistant}</small></span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-3 3V11.5A7.5 7.5 0 0 1 9.5 4h3a7.5 7.5 0 0 1 7.5 7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>
  </aside>;
}

export default function OliviaChat() {
  const pathname = usePathname() || "/";
  const search = useSearchParams();
  if (!isPublicPage(pathname) || search?.has("studio-preview")) return null;
  return <Panel locale={localeFromPath(pathname)} pagePath={pathname} />;
}
