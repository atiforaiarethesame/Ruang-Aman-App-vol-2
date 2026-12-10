import { Check, Info, PhoneCall } from 'lucide-react';
import { USAGE_STEPS, USER_BENEFITS } from '../data/ruangAmanContent';

const STEP_PALETTES = [
  { card: 'bg-[#FFE4E6]', badge: 'bg-[#EF5B5B] text-white' },
  { card: 'bg-[#FEF3C7]', badge: 'bg-[#F5C451] text-[#20332D]' },
  { card: 'bg-[#E9F7F0]', badge: 'bg-[#15966B] text-white' },
  { card: 'bg-[#E0F2FE]', badge: 'bg-[#0EA5E9] text-white' },
];

export function HowToAndBenefits() {
  return (
    <section id="cara-pakai" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border-2 border-[#20332D] bg-white p-6 shadow-[0_6px_0_#20332D] sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#15966B]">
              Cara Menggunakan Aplikasi
            </p>
            <h2 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
              Empat Langkah Simpel dari Melapor hingga Didampingi
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
              Alur aplikasi dibuat ringkas agar siswa dapat langsung memahami langkah yang perlu
              dilakukan tanpa kebingungan.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USAGE_STEPS.map((item, idx) => {
              const palette = STEP_PALETTES[idx % STEP_PALETTES.length];
              return (
                <li
                  key={item.step}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-[#20332D] p-5 ${palette.card}`}
                >
                  <div>
                    <span
                      className={`font-display inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] text-xs font-extrabold ${palette.badge}`}
                    >
                      {item.step}
                    </span>
                    <h3 className="font-display mt-3.5 text-base font-extrabold text-[#20332D]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#20332D]/80">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Manfaat bagi Pengguna */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {USER_BENEFITS.map((benefit, idx) => (
              <article
                key={benefit.audience}
                className={`rounded-[22px] border-2 border-[#20332D] p-6 sm:p-7 ${
                  idx === 0 ? 'bg-[#E9F7F0]' : 'bg-[#F5F7F6]'
                }`}
              >
                <p className="text-xs font-bold text-[#0B6249]">{benefit.audience}</p>
                <h3 className="font-display mt-1.5 text-xl font-extrabold text-[#20332D]">
                  {benefit.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {benefit.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#20332D]/85"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#20332D] bg-[#15966B] text-white">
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
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-[20px] border-2 border-[#20332D] bg-[#FEF3C7] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#F5C451] text-[#20332D]">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
                <p className="font-display font-extrabold text-[#20332D]">
                  Catatan Mode Simulasi Aplikasi
                </p>
                <p className="mt-1">
                  Aplikasi RUANG AMAN saat ini menyediakan simulasi peran Pelapor dan Admin secara
                  lokal di browser agar alur pelaporan dan pendampingan dapat dicoba dengan mudah.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-[20px] border-2 border-[#20332D] bg-[#FFE4E6] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#EF5B5B] text-white">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
                <p className="font-display font-extrabold text-[#9B2C2C]">
                  Kondisi Ancaman Fisik Langsung
                </p>
                <p className="mt-1">
                  Apabila kamu atau temanmu mengalami bahaya fisik mendesak, segera minta bantuan
                  orang dewasa tepercaya atau hubungi layanan resmi{' '}
                  <strong className="font-bold text-[#20332D]">SAPA 129 (KemenPPPA)</strong> di
                  nomor telepon <span className="font-mono-tabular font-bold">129</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
