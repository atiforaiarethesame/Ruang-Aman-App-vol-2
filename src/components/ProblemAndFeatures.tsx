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

export function ProblemAndFeatures() {
  return (
    <>
      <section
        id="masalah"
        className="border-b border-[#20332D]/10 bg-[#F5F7F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#15966B]">
                Latar Belakang Masalah
              </p>
              <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
                Mengapa Siswa Sering Ragu Melaporkan Perundungan?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
                Di lingkungan SMP dan SMA, perundungan tidak selalu berhenti dengan sendirinya.
                Namun banyak siswa memilih memendam pengalaman mereka karena tidak memiliki jalur
                pelaporan yang dirasa aman dan berpihak pada perlindungan korban.
              </p>

              <div className="mt-6 rounded-2xl border border-[#15966B]/20 bg-[#E9F7F0] p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15966B] text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0B6249]">
                      Pendekatan Lembaga Independen
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80 sm:text-sm">
                      Laporan di RUANG AMAN dibaca dan ditangani oleh staf profesional lembaga
                      independen, bukan oleh guru atau petugas sekolah, sehingga pelapor memiliki
                      ruang yang lebih tenang dan objektif.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {PROBLEMS.map((item) => (
                <article
                  key={item.number}
                  className="flex flex-col justify-between rounded-2xl border border-[#20332D]/10 bg-white p-6"
                >
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#15966B]">
                      {item.number}.
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#20332D]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#20332D]/75">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="border-b border-[#20332D]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#15966B]">
              Fitur Utama Aplikasi
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
              Dirancang Khusus untuk Alur Pelaporan yang Jelas dan Aman
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#20332D]/75 sm:text-base">
              Seluruh fitur di dalam RUANG AMAN disusun agar siswa mudah membuat laporan, memilih
              pendamping yang tepat, dan memantau prosesnya hingga tuntas.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id] ?? FileText;
              return (
                <article
                  key={feature.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#20332D]/10 bg-[#F5F7F6] p-6 transition-colors hover:border-[#15966B]/35 hover:bg-white"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#20332D]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#20332D]/75">
                      {feature.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#20332D]/10 pt-3.5 text-xs font-medium text-[#0B6249]">
                    {feature.highlight}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-[#20332D]/10 bg-[#F5F7F6] px-6 py-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-[#20332D]">
                Kategori laporan yang tersedia di aplikasi:
              </p>
              <p className="text-xs sm:text-sm text-[#0B6249] font-medium">
                {SUPPORTED_CATEGORIES.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
