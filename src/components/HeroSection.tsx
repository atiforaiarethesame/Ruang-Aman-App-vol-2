import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { APP_URL } from '../data/ruangAmanContent';

const HERO_ILLUSTRATION_PATH =
  '/src/assets/images/hero_ruang_aman_illustration_1796883313227.jpg';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="atas" className="pt-8 pb-8 sm:pt-12 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border-2 border-[#20332D] bg-white p-6 shadow-[0_6px_0_#20332D] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#15966B]">
                  RUANG AMAN <span aria-hidden="true">·</span> Berani Melapor, Aman dalam Penanganan
                </p>

                <h1 className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#20332D] [text-wrap:balance]">
                  Kamu Tidak Sendirian.{' '}
                  <span className="text-[#15966B]">Kami Siap Mendengarkan.</span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
                  Saluran aman bagi siswa <strong className="font-bold text-[#20332D]">SMP dan SMA</strong>{' '}
                  untuk melaporkan perundungan. Semua laporan ditangani langsung oleh{' '}
                  <strong className="font-bold text-[#0B6249]">
                    tim lembaga independen RUANG AMAN
                  </strong>{' '}
                  (bukan petugas sekolah), agar kamu merasa tenang, didengar, dan terlindungi.
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="genz-pop-btn inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#EF5B5B] px-6 py-3 text-sm font-bold text-white hover:bg-[#E04848] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20332D]"
                  >
                    <span>Mulai Sekarang</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#tampilan"
                    className="genz-pop-btn inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#F5C451] px-5 py-3 text-sm font-bold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20332D]"
                  >
                    <span>Lihat Tampilan Aplikasi</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t-2 border-[#20332D]/10 pt-5 text-xs sm:text-sm font-semibold text-[#20332D]/70">
                  <span>Lembaga independen</span>
                  <span aria-hidden="true">·</span>
                  <span>Opsi identitas samaran</span>
                  <span aria-hidden="true">·</span>
                  <span>Progres 6 tahap transparan</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[440px] py-3 sm:px-3">
                {/* Stacked tactile backdrop cards matching ruang-aman-app-i9ww.vercel.app */}
                <div
                  aria-hidden="true"
                  className="absolute inset-3 -rotate-3 rounded-[26px] border-2 border-[#20332D] bg-[#5B4CF5]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rotate-2 rounded-[26px] border-2 border-[#20332D] bg-[#F5C451]"
                />

                <div className="relative overflow-hidden rounded-[24px] border-2 border-[#20332D] bg-white">
                  {!imgError ? (
                    <img
                      src={HERO_ILLUSTRATION_PATH}
                      alt="Ilustrasi siswa SMP/SMA berdiskusi dengan petugas pendamping RUANG AMAN dalam suasana yang aman dan tenang"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#E9F7F0] p-8 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#15966B] text-white">
                        <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <p className="font-display mt-4 text-base font-extrabold text-[#0B6249]">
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
        </div>
      </div>
    </section>
  );
}
