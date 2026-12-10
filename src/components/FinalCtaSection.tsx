import { ArrowUpRight } from 'lucide-react';
import { APP_URL } from '../data/ruangAmanContent';

export function FinalCtaSection() {
  return (
    <section className="py-10 pb-16 sm:py-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border-2 border-[#20332D] bg-gradient-to-br from-[#15966B] to-[#0B6249] px-6 py-12 text-center text-white shadow-[0_6px_0_#20332D] sm:px-10 sm:py-16">
          <p className="text-xs sm:text-sm font-bold text-[#FEF3C7]">
            RUANG AMAN <span aria-hidden="true">·</span> Berani Melapor, Aman dalam Penanganan
          </p>

          <h2 className="font-display mx-auto mt-3 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl [text-wrap:balance]">
            Siap Mencoba Alur Pelaporan dan Pendampingan di RUANG AMAN?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E9F7F0]/90 sm:text-base">
            Buka aplikasi utama untuk melihat bagaimana formulir pelaporan, pemilihan petugas
            independen, pemantauan progres, dan komunikasi aman bekerja secara langsung.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="genz-pop-btn inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#F5C451] px-7 py-3.5 text-sm font-extrabold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Coba Ruang Aman Sekarang</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
