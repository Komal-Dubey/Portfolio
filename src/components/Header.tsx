import { Moon, Send, Sun } from "lucide-react";

type Props = { dark: boolean; onDark: (dark: boolean) => void };

export function Header({ dark, onDark }: Props) {
  const Icon = dark ? Sun : Moon;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="mr-auto flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="size-10" />
          <span>
            <span className="block leading-tight font-bold">Komal Dubey</span>
            <span className="block text-sm leading-tight text-soft">Software Developer</span>
          </span>
        </a>
        <a href="#contact" className="button button-glass hidden h-10 px-4 text-sm sm:inline-flex">
          <Send className="size-4 text-blue-text" />
          Get in touch
        </a>
        <button
          onClick={() => onDark(!dark)}
          aria-label={dark ? "Use light theme" : "Use dark theme"}
          className="button button-glass size-11 px-0"
        >
          <Icon className={`size-4.5 ${dark ? "text-amber-400" : "text-blue-text"}`} />
        </button>
      </div>
    </header>
  );
}
