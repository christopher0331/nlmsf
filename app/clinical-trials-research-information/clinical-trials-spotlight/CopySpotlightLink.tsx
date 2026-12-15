"use client";

import { useState } from "react";

type CopySpotlightLinkProps = {
  id: string;
  title: string;
};

function absoluteEntryUrl(id: string): string {
  const path = window.location.pathname || "/";
  return `${window.location.origin}${path}#${id}`;
}

async function writeClipboard(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fall through to the selection-based copy when clipboard permission is blocked.
  }
  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.left = "-9999px";
  document.body.appendChild(input);
  input.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(input);
  if (!ok) throw new Error("copy failed");
}

export default function CopySpotlightLink({ id, title }: CopySpotlightLinkProps) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await writeClipboard(absoluteEntryUrl(id));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy link to ${title}`}
      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
    >
      <i className="fas fa-link" aria-hidden />
      <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
    </button>
  );
}
