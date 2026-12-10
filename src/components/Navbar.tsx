import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { APP_URL, NAV_LINKS } from '../data/ruangAmanContent';
import { RuangAmanLogo } from './RuangAmanLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#20332D]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#atas"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0B6249] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15966B]"
        >
          <RuangAmanLogo size={32} />
          <span>RUANG AMAN</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#20332D]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0B6249] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15966B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B6249] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15966B]"
          >
            <span>Buka Aplikasi</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#20332D]/10 text-[#20332D] transition-colors hover:bg-[#F5F7F6] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#20332D]/10 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#20332D]/85 transition-colors hover:bg-[#E9F7F0] hover:text-[#0B6249]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#15966B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6249]"
              >
                <span>Buka Aplikasi</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
