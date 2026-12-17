"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Play } from "lucide-react";
import { buildRustPlaygroundUrl } from "@/lib/playground";

interface PlaygroundButtonProps {
  code: string;
  label?: string;
  variant?: "default" | "compact";
  showCopy?: boolean;
}

function copySynchronouslyFallback(text: string): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function PlaygroundButton({
  code,
  label = "Coba di Rust Playground",
  variant = "default",
  showCopy = false,
}: PlaygroundButtonProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const href = buildRustPlaygroundUrl(code, "2021");

  const handleCopy = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const markCopied = () => {
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => {
        setCopyState("idle");
      }, 1800);
    };

    const markError = () => {
      setCopyState("error");
      timerRef.current = window.setTimeout(() => {
        setCopyState("idle");
      }, 2600);
    };

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(markCopied).catch(() => {
        if (copySynchronouslyFallback(code)) {
          markCopied();
        } else {
          markError();
        }
      });
      return;
    }

    if (copySynchronouslyFallback(code)) {
      markCopied();
    } else {
      markError();
    }
  };

  if (variant === "compact") {
    return (
      <div className="inline-flex flex-wrap items-center gap-2">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
        >
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
          <span>{label}</span>
          <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
        </a>
        {showCopy && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {copyState === "copied" ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--emerald)]" aria-hidden="true" />
                <span className="text-[var(--emerald)]">Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Salin</span>
              </>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[var(--accent-strong)] active:scale-[0.98]"
      >
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        <span>{label}</span>
        <ExternalLink className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
      </a>

      {showCopy && (
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent-soft)]"
        >
          {copyState === "copied" ? (
            <>
              <Check className="h-4 w-4 text-[var(--emerald)]" aria-hidden="true" />
              <span className="text-[var(--emerald)]">Kode tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      )}

      {copyState === "error" && (
        <span role="status" className="text-xs text-[var(--rose)]">
          Gagal menyalin otomatis. Silakan blok & salin kode manual.
        </span>
      )}
    </div>
  );
}
