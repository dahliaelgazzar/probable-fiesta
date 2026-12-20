import Link from "next/link";

export function LanyardLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/lanyard" className={`group inline-flex items-center gap-2 ${className}`}>
      <span className="relative grid h-9 w-7 place-items-center rounded-md bg-lime text-ink transition-transform group-hover:-rotate-6">
        <span className="absolute top-1 h-1 w-3 rounded-full bg-ink" />
        <span className="mt-2 font-display text-sm">L</span>
      </span>
      <span className="font-display text-2xl tracking-wide uppercase">Lanyard</span>
    </Link>
  );
}

const links = [
  { href: "/lanyard#features", label: "Product" },
  { href: "/lanyard#who", label: "Who it's for" },
  { href: "/lanyard#setlist", label: "How it works" },
  { href: "/lanyard#pricing", label: "Pricing" },
];

export default function LanyardNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <LanyardLogo />
        <ul className="hidden items-center gap-8 font-mono text-xs tracking-widest uppercase md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-chalk/70 transition-colors hover:text-lime">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href="/lanyard/portal"
            className="hidden font-mono text-xs tracking-widest uppercase text-chalk/70 hover:text-pink sm:inline"
          >
            Live demo →
          </Link>
          <Link
            href="/lanyard/join"
            className="rounded-full bg-lime px-5 py-2.5 font-mono text-xs font-bold tracking-widest text-ink uppercase transition-transform hover:-rotate-2 hover:scale-105"
          >
            Get your pass
          </Link>
        </div>
      </nav>
    </header>
  );
}
