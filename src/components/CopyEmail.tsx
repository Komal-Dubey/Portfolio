import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { LINKS } from "../data/content";

export function CopyEmail({ className }: { className: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const Icon = copied ? Check : Copy;
  return (
    <button onClick={copyEmail} className={`button ${className}`}>
      <Icon className="size-4.5" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
