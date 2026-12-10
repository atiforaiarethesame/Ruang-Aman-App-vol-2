import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { APP_URL } from '../data/ruangAmanContent';

const HERO_ILLUSTRATION_PATH =
  '/src/assets/images/hero_ruang_aman_illustration_1796883313227.jpg';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="atas"
      className="border-b border-[#20332D]/10 bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#0B6249]">
                RUANG AMAN <span aria-hidden="true">·</span> Berani Melapor, Aman dalam Penanganan
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#20332D] [text-wrap:balance]">
                Saluran Aman untuk Melapor dan Mendampingi Siswa dari Perundungan
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#20332D]/80 sm:text-[17px]">
                <strong className="font-semibold text-[#0B6249]">RUANG AMAN</strong> adalah platform
                pelaporan dan pemantauan kasus perundungan bagi siswa{' '}
                <strong className="font-semibold text-[#20332D]">SMP dan SMA</strong> yang dikelola
                oleh lembaga independen di luar struktur sekolah agar proses berjalan objektif,
                terarah, dan transparan.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15966B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B6249] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15966B]"
                >
                  <span>Mulai Sekarang</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#tampilan"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] px-5 py-3 text-sm font-semibold text-[#20332D] transition-colors hover:border-[#15966B]/40 hover:bg-[#E9F7F0] hover:text-[#0B6249] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15966B]"
                >
                  <span>Lihat Tampilan Aplikasi</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#20332D]/10 pt-5 text-xs sm:text-sm text-[#20332D]/70">
                <span>Dikelola lembaga independen</span>
                <span aria-hidden="true">·</span>
                <span>Mendukung identitas samaran</span>
                <span aria-hidden="true">·</span>
                <span>Progres 6 tahap transparan</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-[22px] border border-[#20332D]/10 bg-[#E9F7F0]">
              {!imgError ? (
                <img
                  src={HERO_ILLUSTRATION_PATH}
                  alt="Ilustrasi siswa SMP/SMA berdiskusi dengan petugas pendamping RUANG AMAN dalam suasana yang aman dan tenang"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#E9F7F0] via-[#F5F7F6] to-[#D9EFE4] p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#15966B] text-white">
                    <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-bold text-[#0B6249]">
                    RUANG AMAN · Pendampingan Independen
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#20332D]/75">
                    Lingkungan pelaporan yang aman dan terstruktur bagi siswa SMP dan SMA.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
