import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { APP_URL, CONTACT_INFO, NAV_LINKS } from '../data/ruangAmanContent';
import { RuangAmanLogo } from './RuangAmanLogo';

export function Footer() {
  return (
    <footer id="kontak" className="border-t-2 border-[#20332D] bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Brand & Deskripsi */}
          <div className="space-y-3 lg:col-span-5">
            <a
              href="#atas"
              className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold text-[#0B6249]"
            >
              <RuangAmanLogo size={32} />
              <span>RUANG AMAN</span>
            </a>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#20332D]/75">
              Platform layanan pelaporan dan pemantauan kasus perundungan bagi siswa SMP dan SMA
              oleh lembaga independen RUANG AMAN.
            </p>
          </div>

          {/* Informasi Kontak */}
          <div className="rounded-[20px] border-2 border-[#20332D] bg-[#E9F7F0] p-5 lg:col-span-4">
            <p className="font-display text-sm font-extrabold text-[#0B6249]">Kontak RUANG AMAN</p>
            <div className="mt-3 space-y-2.5 text-xs sm:text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 font-semibold text-[#20332D] transition-colors hover:text-[#0B6249]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#20332D] bg-white text-[#15966B]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="break-all">{CONTACT_INFO.email}</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-[#20332D] transition-colors hover:text-[#0B6249]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#20332D] bg-white text-[#15966B]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-tabular">{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3 lg:col-span-3">
            <p className="font-display text-sm font-extrabold text-[#20332D]">Navigasi</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs sm:text-sm font-semibold text-[#20332D]/80 lg:flex-col">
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
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t-2 border-[#20332D]/10 pt-6 text-xs text-[#20332D]/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#20332D]/80">
            RUANG AMAN — Berani Melapor, Aman dalam Penanganan
          </p>
          <p>© {new Date().getFullYear()} RUANG AMAN. Halaman informasi & promosi aplikasi.</p>
        </div>
      </div>
    </footer>
  );
}
