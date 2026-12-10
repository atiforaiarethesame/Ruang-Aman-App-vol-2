import { ArrowUpRight } from 'lucide-react';
import { APP_URL, NAV_LINKS } from '../data/ruangAmanContent';
import { RuangAmanLogo } from './RuangAmanLogo';

export function Footer() {
  return (
    <footer className="border-t-2 border-[#20332D] bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <a
              href="#atas"
              className="font-display inline-flex items-center gap-2.5 text-base font-extrabold text-[#0B6249]"
            >
              <RuangAmanLogo size={30} />
              <span>RUANG AMAN</span>
            </a>
            <p className="max-w-md text-xs leading-relaxed text-[#20332D]/75">
              Platform layanan pelaporan dan pemantauan kasus perundungan bagi siswa SMP dan SMA
              oleh lembaga independen RUANG AMAN.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm font-semibold text-[#20332D]/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#0B6249] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#15966B] hover:text-[#0B6249] whitespace-nowrap"
            >
              <span>Aplikasi Utama</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t-2 border-[#20332D]/10 pt-6 text-xs text-[#20332D]/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#20332D]/80">
            RUANG AMAN — Berani Melapor, Aman dalam Penanganan
          </p>
          <p>© {new Date().getFullYear()} RUANG AMAN. Halaman informasi & promosi aplikasi.</p>
        </div>
      </div>
    </footer>
  );
}
