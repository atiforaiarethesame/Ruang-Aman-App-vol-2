import {
  FileText,
  History,
  ListChecks,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  FEATURES,
  PROBLEMS,
  SUPPORTED_CATEGORIES,
} from '../data/ruangAmanContent';

const FEATURE_ICONS: Record<string, typeof FileText> = {
  formulir: FileText,
  petugas: UserCheck,
  pantau: ListChecks,
  komunikasi: MessageSquare,
  riwayat: History,
  simulasi: Users,
};

const PROBLEM_PALETTES = [
  { bg: 'bg-[#FFE4E6]', badgeBg: 'bg-[#EF5B5B]', badgeText: 'text-white' },
  { bg: 'bg-[#FEF3C7]', badgeBg: 'bg-[#F5C451]', badgeText: 'text-[#20332D]' },
  { bg: 'bg-[#E0F2FE]', badgeBg: 'bg-[#0EA5E9]', badgeText: 'text-white' },
  { bg: 'bg-[#EDE9FE]', badgeBg: 'bg-[#5B4CF5]', badgeText: 'text-white' },
];

const FEATURE_CARD_STYLES = [
  { bg: 'bg-[#E9F7F0]', iconBg: 'bg-[#15966B]', iconText: 'text-white', accent: 'text-[#0B6249]' },
  { bg: 'bg-[#FEF3C7]', iconBg: 'bg-[#F5C451]', iconText: 'text-[#20332D]', accent: 'text-[#684C04]' },
  { bg: 'bg-[#E0F2FE]', iconBg: 'bg-[#0EA5E9]', iconText: 'text-white', accent: 'text-[#0C4A6E]' },
  { bg: 'bg-[#FFE4E6]', iconBg: 'bg-[#EF5B5B]', iconText: 'text-white', accent: 'text-[#9B2C2C]' },
  { bg: 'bg-[#EDE9FE]', iconBg: 'bg-[#5B4CF5]', iconText: 'text-white', accent: 'text-[#4C1D95]' },
  { bg: 'bg-white', iconBg: 'bg-[#0B6249]', iconText: 'text-white', accent: 'text-[#0B6249]' },
];

export function ProblemAndFeatures() {
  return (
    <>
      <section id="masalah" className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-[#20332D] bg-white p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#15966B]">
                  Latar Belakang Masalah
                </p>
                <h2 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
                  Mengapa Siswa Sering Ragu Melapor?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
                  Di lingkungan SMP dan SMA, perundungan sering tidak dilaporkan karena siswa
                  merasa belum ada jalur yang benar-benar tenang, privat, dan jelas kelanjutannya.
                </p>
              </div>

              <div className="mt-6 rounded-[20px] border-2 border-[#20332D] bg-[#E9F7F0] p-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#15966B] text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#0B6249]">
                      Dikelola Lembaga Independen
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#20332D]/85">
                      Laporan di RUANG AMAN dibaca dan ditangani oleh staf lembaga independen,
                      bukan petugas atau guru sekolah, sehingga pelapor lebih tenang dan objektif.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {PROBLEMS.map((item, idx) => {
                const palette = PROBLEM_PALETTES[idx % PROBLEM_PALETTES.length];
                return (
                  <article
                    key={item.number}
                    className={`flex flex-col justify-between rounded-[22px] border-2 border-[#20332D] p-5 sm:p-6 ${palette.bg}`}
                  >
                    <div>
                      <span
                        className={`font-display inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] text-xs font-extrabold ${palette.badgeBg} ${palette.badgeText}`}
                      >
                        {item.number}
                      </span>
                      <h3 className="font-display mt-3.5 text-base font-extrabold text-[#20332D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#20332D]/80">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border-2 border-[#20332D] bg-[#5B4CF5] p-6 text-white shadow-[0_6px_0_#20332D] sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#FEF3C7]">
                Fitur Utama Aplikasi
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                Semua Fitur Dibuat Simpel, Jelas, dan Berpihak pada Keamanan Siswa
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Seluruh fitur berikut tersedia langsung di aplikasi RUANG AMAN untuk membantu siswa
                melapor, memilih pendamping, dan memantau penanganan kasus.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, idx) => {
                const Icon = FEATURE_ICONS[feature.id] ?? FileText;
                const style = FEATURE_CARD_STYLES[idx % FEATURE_CARD_STYLES.length];
                return (
                  <article
                    key={feature.id}
                    className={`flex flex-col justify-between rounded-[20px] border-2 border-[#20332D] p-5 text-[#20332D] transition-transform hover:-translate-y-0.5 ${style.bg}`}
                  >
                    <div>
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#20332D] ${style.iconBg} ${style.iconText}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display mt-4 text-base font-extrabold text-[#20332D]">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#20332D]/80">
                        {feature.description}
                      </p>
                    </div>
                    <p
                      className={`mt-4 border-t-2 border-[#20332D]/10 pt-3 text-xs font-bold ${style.accent}`}
                    >
                      {feature.highlight}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 rounded-[18px] border-2 border-[#20332D] bg-white px-5 py-4 text-[#20332D]">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-display text-sm font-extrabold text-[#20332D]">
                  Kategori laporan di aplikasi:
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#0B6249]">
                  {SUPPORTED_CATEGORIES.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
