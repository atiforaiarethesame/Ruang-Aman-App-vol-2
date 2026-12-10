import { Check, Info, PhoneCall } from 'lucide-react';
import { USAGE_STEPS, USER_BENEFITS } from '../data/ruangAmanContent';

export function HowToAndBenefits() {
  return (
    <section id="cara-pakai" className="border-b border-[#20332D]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cara Menggunakan Aplikasi */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#15966B]">
            Cara Menggunakan Aplikasi
          </p>
          <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
            Empat Langkah Sederhana dari Melapor hingga Didampingi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#20332D]/75 sm:text-base">
            Alur aplikasi dibuat ringkas agar siswa dapat langsung memahami langkah yang perlu
            dilakukan tanpa kebingungan.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {USAGE_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-[#20332D]/10 bg-[#F5F7F6] p-6"
            >
              <div>
                <span className="font-mono-tabular text-sm font-bold text-[#15966B]">
                  {item.step}.
                </span>
                <h3 className="mt-3 text-base font-bold text-[#20332D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#20332D]/75">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Manfaat bagi Pengguna */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {USER_BENEFITS.map((benefit) => (
            <article
              key={benefit.audience}
              className="rounded-2xl border border-[#20332D]/10 bg-[#F5F7F6] p-6 sm:p-8"
            >
              <p className="text-xs font-semibold text-[#15966B]">{benefit.audience}</p>
              <h3 className="mt-2 text-xl font-bold text-[#20332D]">{benefit.title}</h3>
              <ul className="mt-5 space-y-3">
                {benefit.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#20332D]/80"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E9F7F0] text-[#15966B]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Catatan Transparansi & Darurat (Sesuai Aplikasi Asli) */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-[#20332D]/10 bg-white p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#15966B]" aria-hidden="true" />
            <div className="text-xs sm:text-sm leading-relaxed text-[#20332D]/75">
              <p className="font-semibold text-[#20332D]">Catatan Mode Simulasi Aplikasi</p>
              <p className="mt-1">
                Aplikasi RUANG AMAN saat ini menyediakan simulasi peran Pelapor dan Admin secara
                lokal di browser agar alur pelaporan dan pendampingan dapat dicoba dengan mudah.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#EF5B5B]/25 bg-[#FEF2F2] p-5">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#C53030]" aria-hidden="true" />
            <div className="text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
              <p className="font-semibold text-[#9B2C2C]">Kondisi Ancaman Fisik Langsung</p>
              <p className="mt-1">
                Apabila kamu atau temanmu mengalami bahaya fisik mendesak, segera minta bantuan
                orang dewasa tepercaya atau hubungi layanan resmi{' '}
                <strong className="font-semibold text-[#20332D]">SAPA 129 (KemenPPPA)</strong> di
                nomor telepon <span className="font-mono-tabular font-semibold">129</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
