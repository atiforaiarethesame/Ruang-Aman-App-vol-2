import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Home,
  ListChecks,
  MessageSquare,
  Send,
  Shield,
  UserCheck,
} from 'lucide-react';
import { APP_URL, TIMELINE_STAGES } from '../data/ruangAmanContent';
import { RuangAmanLogo } from './RuangAmanLogo';

type MockupTab = 'beranda' | 'formulir' | 'pantau' | 'komunikasi';

interface AppShowcaseProps {
  /**
   * Opsional: isi dengan path gambar screenshot asli (mis. "/screenshots/ruang-aman.png")
   * apabila ingin mengganti mockup interaktif dengan gambar statis.
   */
  screenshotUrl?: string;
}

const PREVIEW_TABS: { id: MockupTab; label: string; caption: string }[] = [
  {
    id: 'beranda',
    label: 'Beranda Pelapor',
    caption: 'Ringkasan akses cepat layanan pelaporan dan alur kerja lembaga independen.',
  },
  {
    id: 'formulir',
    label: 'Formulir Laporan',
    caption: 'Pengisian kategori perundungan, lokasi, kronologi, serta pilihan identitas samaran.',
  },
  {
    id: 'pantau',
    label: 'Pantau Progres',
    caption: 'Linimasa 6 tahap penanganan dari laporan diterima hingga evaluasi selesai.',
  },
  {
    id: 'komunikasi',
    label: 'Komunikasi Aman',
    caption: 'Ruang pesan terarah antara pelapor dan petugas pendamping yang ditugaskan.',
  },
];

export function AppShowcase({ screenshotUrl }: AppShowcaseProps) {
  const [activeTab, setActiveTab] = useState<MockupTab>('beranda');
  const currentCaption =
    PREVIEW_TABS.find((t) => t.id === activeTab)?.caption ?? PREVIEW_TABS[0].caption;

  return (
    <section
      id="tampilan"
      className="border-b border-[#20332D]/10 bg-[#F5F7F6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#15966B]">
              Gambaran Antarmuka Aplikasi
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
              Tampilan Bersih, Tenang, dan Mudah Dipahami Siswa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#20332D]/75 sm:text-base">
              Pilih bagian di bawah untuk melihat bagaimana RUANG AMAN menata proses pelaporan,
              pemantauan progres, dan komunikasi pendampingan.
            </p>
          </div>

          {!screenshotUrl && (
            <div
              role="tablist"
              aria-label="Pratinjau tampilan aplikasi RUANG AMAN"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#20332D]/10 bg-white p-1.5"
            >
              {PREVIEW_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#15966B] text-white'
                        : 'text-[#20332D]/75 hover:bg-[#F5F7F6] hover:text-[#20332D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 overflow-hidden rounded-[22px] border border-[#20332D]/15 bg-white shadow-sm">
          {/* Browser Chrome Header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#20332D]/10 bg-[#F5F7F6] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#20332D]/20" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#20332D]/20" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#20332D]/20" aria-hidden="true" />
            </div>
            <div className="truncate rounded-lg border border-[#20332D]/10 bg-white px-3 py-1 font-mono-tabular text-[11px] text-[#20332D]/70">
              ruang-aman-app.vercel.app
            </div>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6249] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Buka Langsung</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {screenshotUrl ? (
            <img
              src={screenshotUrl}
              alt="Tangkapan layar antarmuka aplikasi RUANG AMAN"
              referrerPolicy="no-referrer"
              className="w-full object-cover"
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* App Sidebar Mockup */}
              <aside className="hidden lg:flex lg:col-span-3 lg:flex-col lg:justify-between lg:border-r lg:border-[#20332D]/10 lg:bg-white lg:p-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <RuangAmanLogo size={32} />
                    <div>
                      <p className="text-sm font-bold tracking-tight text-[#0B6249]">RUANG AMAN</p>
                      <p className="text-[11px] text-[#20332D]/60">Lembaga Perlindungan Siswa</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-[#F5F7F6] p-2">
                    <p className="px-2 pb-1 text-[11px] font-medium text-[#20332D]/60">
                      Mode Simulasi Peran
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      <span className="rounded-lg bg-[#15966B] px-2 py-1.5 text-center text-xs font-semibold text-white">
                        Pelapor
                      </span>
                      <span className="rounded-lg px-2 py-1.5 text-center text-xs font-medium text-[#20332D]/70">
                        Admin
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-1 text-xs">
                    {[
                      { id: 'beranda' as const, label: 'Beranda', Icon: Home },
                      { id: 'formulir' as const, label: 'Buat Laporan', Icon: FileText },
                      { id: 'pantau' as const, label: 'Pantau Laporan', Icon: ListChecks },
                      { id: 'komunikasi' as const, label: 'Komunikasi Aman', Icon: MessageSquare },
                    ].map(({ id, label, Icon }) => {
                      const active = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveTab(id)}
                          className={`flex min-h-[40px] w-full items-center gap-2.5 rounded-xl px-3 font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E9F7F0] font-semibold text-[#0B6249]'
                              : 'text-[#20332D]/75 hover:bg-[#F5F7F6]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-[#15966B]' : 'text-[#20332D]/50'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#20332D]/10 pt-4 text-[11px] text-[#20332D]/65">
                  <p className="font-semibold text-[#20332D]">Dikelola Lembaga Independen</p>
                  <p className="mt-0.5 leading-relaxed">
                    Terpisah dari struktur internal sekolah untuk objektivitas penanganan.
                  </p>
                </div>
              </aside>

              {/* App Main Viewport Mockup */}
              <div className="bg-[#F5F7F6] p-5 sm:p-8 lg:col-span-9">
                {activeTab === 'beranda' && (
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#20332D]/10 bg-white p-6">
                      <p className="text-xs font-semibold text-[#15966B]">
                        Halo, selamat datang di RUANG AMAN (SMA)
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold text-[#20332D] sm:text-2xl">
                        Kamu Tidak Sendirian. Kami Siap Mendengarkan.
                      </h3>
                      <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#20332D]/75">
                        Laporanmu diterima dan ditangani oleh petugas lembaga independen RUANG
                        AMAN, bukan petugas sekolah, sehingga proses berjalan lebih objektif.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF5B5B] px-4 py-2.5 text-xs font-semibold text-white">
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          Buat Laporan
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#15966B]/30 bg-[#E9F7F0] px-4 py-2.5 text-xs font-semibold text-[#0B6249]">
                          <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                          Pantau Laporan
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#20332D]/10 bg-white p-4">
                        <UserCheck className="h-4 w-4 text-[#15966B]" aria-hidden="true" />
                        <p className="mt-2.5 text-sm font-bold text-[#20332D]">Pilih Petugas</p>
                        <p className="mt-1 text-xs text-[#20332D]/70">
                          Kenali keahlian konselor sebelum memilih preferensi pendamping.
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#20332D]/10 bg-white p-4">
                        <ListChecks className="h-4 w-4 text-[#15966B]" aria-hidden="true" />
                        <p className="mt-2.5 text-sm font-bold text-[#20332D]">Pantau Progres</p>
                        <p className="mt-1 text-xs text-[#20332D]/70">
                          Lacak status laporan dari diterima hingga evaluasi akhir.
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#20332D]/10 bg-white p-4">
                        <MessageSquare className="h-4 w-4 text-[#15966B]" aria-hidden="true" />
                        <p className="mt-2.5 text-sm font-bold text-[#20332D]">Komunikasi Aman</p>
                        <p className="mt-1 text-xs text-[#20332D]/70">
                          Berdiskusi tenang dengan petugas yang sudah ditugaskan.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'formulir' && (
                  <div className="rounded-2xl border border-[#20332D]/10 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#20332D]/10 pb-4">
                      <div>
                        <p className="text-xs font-medium text-[#15966B]">Formulir Pelaporan</p>
                        <h3 className="mt-0.5 text-lg font-bold text-[#20332D]">
                          Laporkan Kejadian dengan Nyaman
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#20332D]/60">
                        Langkah 1 · Isi & Tinjau Ringkasan
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-[#20332D]/70">Kategori Bullying</p>
                        <div className="mt-1.5 rounded-xl border border-[#15966B]/40 bg-[#E9F7F0] px-3.5 py-2.5 text-sm font-semibold text-[#0B6249]">
                          Bullying verbal
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#20332D]/70">Mode Identitas</p>
                        <div className="mt-1.5 rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] px-3.5 py-2.5 text-sm font-medium text-[#20332D]">
                          Identitas Samaran
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-semibold text-[#20332D]/70">Lokasi Kejadian</p>
                        <div className="mt-1.5 rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] px-3.5 py-2.5 text-sm text-[#20332D]">
                          Koridor Lantai 2 Dekat Ruang Perpustakaan
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-semibold text-[#20332D]/70">
                          Kronologi Kejadian
                        </p>
                        <div className="mt-1.5 rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] p-3.5 text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
                          Selama dua minggu terakhir saat jam istirahat di area koridor, beberapa
                          teman berulang kali melontarkan ejekan yang membuat pelapor merasa cemas.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'pantau' && (
                  <div className="rounded-2xl border border-[#20332D]/10 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#20332D]/10 pb-4">
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-[#15966B]">
                          RA-2026-002
                        </p>
                        <h3 className="mt-0.5 text-lg font-bold text-[#20332D]">
                          Linimasa Penanganan · Cyberbullying
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[#0B6249]">
                        Petugas: Raka Mahendra, S.Kom.
                      </span>
                    </div>

                    <ol className="mt-5 space-y-3">
                      {TIMELINE_STAGES.map((stage, index) => {
                        const completed = index <= 2;
                        const current = index === 2;
                        return (
                          <li
                            key={stage}
                            className={`flex items-center justify-between rounded-xl px-4 py-3 text-xs sm:text-sm ${
                              current
                                ? 'border border-[#15966B]/30 bg-[#E9F7F0] font-semibold text-[#0B6249]'
                                : completed
                                  ? 'bg-[#F5F7F6] text-[#20332D]'
                                  : 'text-[#20332D]/50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              {completed ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-[#15966B]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Clock
                                  className="h-4 w-4 shrink-0 text-[#20332D]/35"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{stage}</span>
                            </div>
                            <span className="font-mono-tabular text-[11px]">
                              Tahap {index + 1}/6
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {activeTab === 'komunikasi' && (
                  <div className="rounded-2xl border border-[#20332D]/10 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#20332D]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B7F8C] text-xs font-bold text-white">
                          RM
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#20332D]">
                            Raka Mahendra, S.Kom.
                          </p>
                          <p className="text-xs text-[#20332D]/65">
                            Spesialis Perundungan Digital · Lembaga RUANG AMAN
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-[#15966B]">
                        RA-2026-002
                      </span>
                    </div>

                    <div className="mt-5 space-y-3 text-xs sm:text-sm">
                      <div className="max-w-lg rounded-2xl bg-[#F5F7F6] p-4 text-[#20332D]">
                        <p className="text-[11px] font-semibold text-[#0B6249]">
                          Petugas Pendamping
                        </p>
                        <p className="mt-1 leading-relaxed">
                          Halo, terima kasih sudah berani bercerita. Kamu bisa ceritakan langkah
                          perlindungan apa yang paling membuatmu merasa aman saat ini.
                        </p>
                      </div>
                      <div className="ml-auto max-w-lg rounded-2xl bg-[#E9F7F0] p-4 text-[#0B6249]">
                        <p className="text-[11px] font-semibold">Pelapor</p>
                        <p className="mt-1 leading-relaxed">
                          Saya ingin konten tersebut berhenti disebarkan dan dibantu langkah aman
                          tanpa membuat situasi kelas makin ramai.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#20332D]/10 bg-[#F5F7F6] px-4 py-2.5 text-xs text-[#20332D]/60">
                      <span>Tulis pesan lanjutan kepada petugas pendamping...</span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#15966B] px-3 py-1.5 font-semibold text-white">
                        <Send className="h-3 w-3" aria-hidden="true" />
                        Kirim
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2 text-xs text-[#20332D]/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Shield className="h-4 w-4 shrink-0 text-[#15966B]" aria-hidden="true" />
            <span>{currentCaption}</span>
          </p>
          <p className="font-mono-tabular text-[#20332D]/55">
            Pratinjau visual antarmuka · Contoh ID laporan: RA-2026-002
          </p>
        </div>
      </div>
    </section>
  );
}
