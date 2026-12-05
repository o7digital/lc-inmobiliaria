"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  ComponentProps,
} from "react";
import { usePathname } from "next/navigation";
import Image, { getImageProps } from "next/image";
import { localeFromPath } from "@/lib/seo/routes";

const Content = createContext<Record<string, string>>({});
export function SiteContent({
  children,
  initialValues,
}: {
  children: ReactNode;
  initialValues: Record<string, string>;
}) {
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);
  return (
    <Content.Provider value={values}>
      {children}
      <VisualBridge />
    </Content.Provider>
  );
}
export function CmsText({
  contentKey,
  children,
}: {
  contentKey: string;
  children: ReactNode;
}) {
  const values = useContext(Content),
    path = usePathname();
  const locale = localeFromPath(path || "");
  const html = values[locale + ":" + contentKey];
  return html !== undefined ? (
    <span
      data-cms-key={contentKey}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : (
    <span data-cms-key={contentKey}>{children}</span>
  );
}
function useImage(key: string) {
  const values = useContext(Content),
    path = usePathname();
  const locale = localeFromPath(path || "");
  const value = values[locale + ":" + key];
  return /^\/api\/studio-media\/[a-f\d-]{36}$/.test(value || "")
    ? value
    : undefined;
}
export function CmsImage({
  contentKey,
  ...props
}: ComponentProps<typeof Image> & { contentKey: string }) {
  const image = useImage(contentKey);
  const original =
    typeof props.src === "object"
      ? "default" in props.src
        ? props.src.default
        : props.src
      : undefined;
  return (
    <Image
      {...props}
      {...(!props.fill
        ? {
            width: props.width || original?.width,
            height: props.height || original?.height,
          }
        : {})}
      src={image || props.src}
      data-cms-image={contentKey}
      data-cms-src={image || (typeof props.src === "string" ? props.src : original?.src)}
    />
  );
}
export function CmsPhoto({ contentKey, ...props }: ComponentProps<"img"> & { contentKey: string }) {
  const image = useImage(contentKey);
  const src = image || props.src;
  if (!src) return null;
  const width = Number(props.width) || (typeof props.style?.width === "number" ? props.style.width : 1200);
  const height = Number(props.height) || (typeof props.style?.height === "number" ? props.style.height : 800);
  const { props: optimized } = getImageProps({ src, alt: props.alt || "", width, height, sizes: props.sizes });
  return <img {...props} {...optimized} data-cms-image={contentKey} data-cms-src={src} />;
}
export function CmsBackground({ contentKey, src, priority = false, imagePosition = "center", sizes = "100vw", ...props }: ComponentProps<"div"> & { contentKey: string; src: string; priority?: boolean; imagePosition?: string; sizes?: string }) {
  const image = useImage(contentKey);
  return <div {...props} data-cms-image={contentKey} data-cms-src={image || src}>
    <Image src={image || src} alt="" fill sizes={sizes} priority={priority} data-cms-background style={{ objectFit: "cover", objectPosition: imagePosition, pointerEvents: "none" }} />
    {props.children}
  </div>;
}
function VisualBridge() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.lang = localeFromPath(path || "/");
    if (
      window.parent === window ||
      !new URLSearchParams(location.search).has("studio-preview")
    )
      return;
    let active = true,
      cleanup = () => {};
    fetch("/api/studio/session")
      .then(async (response) => {
        if (!response.ok || !active) return;
        const style = document.createElement("style");
        style.textContent =
          "[data-cms-key],[data-cms-image]{cursor:pointer!important;outline:1px dashed #1879b580;outline-offset:3px}[data-cms-key]:hover,[data-cms-image]:hover{outline:2px solid #1879b5}.wow{visibility:visible!important;opacity:1!important;transform:none!important}";
        document.head.append(style);
        const field = (el: HTMLElement) => ({
          key: el.dataset.cmsKey || el.dataset.cmsImage,
          kind: el.dataset.cmsImage ? "image" : "text",
          html: el.dataset.cmsImage
            ? el.dataset.cmsSrc || (el instanceof HTMLImageElement
              ? el.src
              : el.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g, ""))
            : el.innerHTML,
        });
        const handler = (event: MouseEvent) => {
          const target = (event.target as Element).closest(
            "[data-cms-key],[data-cms-image]",
          ) as HTMLElement | null;
          if (target) {
            event.preventDefault();
            event.stopPropagation();
            window.parent.postMessage(
              { type: "lc-select", ...field(target) },
              location.origin,
            );
          } else if (
            (event.target as Element).closest("a,button,input,select,form")
          ) {
            event.preventDefault();
            event.stopPropagation();
          }
        };
        const message = (event: MessageEvent) => {
          if (
            event.origin !== location.origin ||
            event.source !== window.parent
          )
            return;
          const d = event.data;
          if (
            d?.type === "lc-preview" &&
            typeof d.key === "string" &&
            typeof d.html === "string"
          ) {
            document
              .querySelectorAll<HTMLElement>("[data-cms-key],[data-cms-image]")
              .forEach((el) => {
                if (el.dataset.cmsKey === d.key) el.innerHTML = d.html;
                else if (
                  el.dataset.cmsImage === d.key &&
                  /^\/api\/studio-media\/[a-f\d-]{36}$/.test(d.html)
                ) {
                  el.dataset.cmsSrc = d.html;
                  const target = el instanceof HTMLImageElement ? el : el.querySelector<HTMLImageElement>("img[data-cms-background]");
                  if (target) {
                    target.removeAttribute("srcset");
                    target.src = d.html;
                  } else el.style.backgroundImage = `url(${d.html})`;
                }
              });
          }
        };
        document.addEventListener("click", handler, true);
        window.addEventListener("message", message);
        window.parent.postMessage(
          {
            type: "lc-ready",
            fields: Array.from(
              document.querySelectorAll<HTMLElement>(
                "[data-cms-key],[data-cms-image]",
              ),
            ).map(field),
          },
          location.origin,
        );
        cleanup = () => {
          style.remove();
          document.removeEventListener("click", handler, true);
          window.removeEventListener("message", message);
        };
      })
      .catch(() => {});
    return () => {
      active = false;
      cleanup();
    };
  }, [path]);
  return null;
}
