"use client";
import { useEffect, useRef } from "react";
export default function RichEditor({
  value,
  onChange,
  identity = "editor",
  inline = false,
}: {
  value: string;
  onChange: (html: string) => void;
  identity?: string;
  inline?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Typing already updates this DOM. Only replace it for an external change.
    if (ref.current && ref.current.innerHTML !== value)
      ref.current.innerHTML = value;
  }, [identity, value]);
  function command(name: string, arg?: string) {
    ref.current?.focus();
    document.execCommand(name, false, arg);
    if (ref.current) onChange(ref.current.innerHTML);
  }
  return (
    <div className="lc-rich">
      <div className="lc-toolbar" role="toolbar" aria-label="Formato de texto">
        {[
          ["bold", "Negrita", "B"],
          ["italic", "Cursiva", "I"],
          ["underline", "Subrayado", "U"],
          ...(!inline
            ? [
                ["insertUnorderedList", "Lista", "• Lista"],
                ["insertOrderedList", "Lista numerada", "1. Lista"],
              ]
            : []),
          ["undo", "Deshacer", "↶"],
          ["removeFormat", "Quitar formato", "Limpiar"],
        ].map(([cmd, label, text]) => (
          <button
            type="button"
            key={cmd}
            title={label}
            aria-label={label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => command(cmd)}
          >
            {text}
          </button>
        ))}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const href = window.prompt("Dirección del enlace", "https://");
            if (href && /^(https?:\/\/|mailto:|tel:)/i.test(href))
              command("createLink", href);
          }}
        >
          Enlace
        </button>
      </div>
      <div
        ref={ref}
        className="lc-rich-input"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label="Texto con formato"
        aria-multiline="true"
        onKeyDown={(e) => {
          if (inline && e.key === "Enter") {
            e.preventDefault();
            command("insertLineBreak");
          }
        }}
        onInput={() => onChange(ref.current?.innerHTML || "")}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand(
            "insertText",
            false,
            e.clipboardData.getData("text/plain"),
          );
          if (ref.current) onChange(ref.current.innerHTML);
        }}
      />
    </div>
  );
}
