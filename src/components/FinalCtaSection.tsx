import { ArrowUpRight } from 'lucide-react';
import { APP_URL } from '../data/ruangAmanContent';

export function FinalCtaSection() {
  return (
    <section className="bg-[#0B6249] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs sm:text-sm font-medium text-[#E9F7F0]/90">
          RUANG AMAN <span aria-hidden="true">·</span> Berani Melapor, Aman dalam Penanganan
        </p>

        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-4xl [text-wrap:balance]">
          Siap Mencoba Alur Pelaporan dan Pendampingan di RUANG AMAN?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E9F7F0]/85 sm:text-base">
          Buka aplikasi utama untuk melihat bagaimana formulir pelaporan, pemilihan petugas
          independen, pemantauan progres, dan komunikasi aman bekerja secara langsung.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#0B6249] transition-colors hover:bg-[#E9F7F0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Coba Ruang Aman Sekarang</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
