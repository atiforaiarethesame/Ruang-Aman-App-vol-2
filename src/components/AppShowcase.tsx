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
    caption: 'Ringkasan aktivitas laporan, progres aktif, dan tim pendamping independen.',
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
    <section id="tampilan" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#15966B]">
              Gambaran Antarmuka Aplikasi
            </p>
            <h2 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-tight text-[#20332D] sm:text-3xl [text-wrap:balance]">
              Tampilan Nyaman, Bersih, dan Ramah bagi Siswa
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
              Pilih tab pratinjau di bawah untuk melihat pengalaman menggunakan aplikasi RUANG AMAN.
            </p>
          </div>

          {!screenshotUrl && (
            <div
              role="tablist"
              aria-label="Pratinjau tampilan aplikasi RUANG AMAN"
              className="flex flex-wrap items-center gap-2"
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
                    className={`min-h-[42px] rounded-xl border-2 border-[#20332D] px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#15966B] text-white shadow-[0_3px_0_#20332D]'
                        : 'bg-white text-[#20332D] hover:bg-[#FEF3C7]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-7 overflow-hidden rounded-[26px] border-2 border-[#20332D] bg-white shadow-[0_6px_0_#20332D]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#20332D] bg-[#FEF3C7] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-[#20332D] bg-[#EF5B5B]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full border border-[#20332D] bg-[#F5C451]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full border border-[#20332D] bg-[#15966B]" aria-hidden="true" />
            </div>
            <div className="truncate rounded-xl border-2 border-[#20332D] bg-white px-3.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#20332D]">
              ruang-aman-app.vercel.app
            </div>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0B6249] hover:underline whitespace-nowrap shrink-0"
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
              {/* Mockup Sidebar */}
              <aside className="hidden lg:flex lg:col-span-3 lg:flex-col lg:justify-between lg:border-r-2 lg:border-[#20332D] lg:bg-white lg:p-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <RuangAmanLogo size={34} />
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-tight text-[#0B6249]">
                        RUANG AMAN
                      </p>
                      <p className="text-[11px] font-semibold text-[#20332D]/60">
                        Lembaga Perlindungan Siswa
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border-2 border-[#20332D] bg-[#F5F7F6] p-1.5">
                    <p className="px-2 pb-1 text-[11px] font-bold text-[#20332D]/70">
                      Mode Simulasi Peran
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <span className="rounded-xl border-2 border-[#20332D] bg-[#15966B] px-2 py-1.5 text-center text-xs font-bold text-white">
                        Pelapor
                      </span>
                      <span className="rounded-xl px-2 py-1.5 text-center text-xs font-bold text-[#20332D]/70">
                        Admin
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-1.5 text-xs">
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
                          className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-2xl px-3 transition-all cursor-pointer ${
                            active
                              ? 'border-2 border-[#20332D] bg-[#E9F7F0] font-extrabold text-[#0B6249] shadow-[0_3px_0_#20332D]'
                              : 'border-2 border-transparent font-semibold text-[#20332D]/75 hover:bg-[#F5F7F6]'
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

                <div className="mt-6 rounded-2xl border border-[#20332D]/15 bg-[#FEF3C7]/70 p-3 text-[11px] leading-relaxed text-[#684C04]">
                  <p className="font-bold text-[#20332D]">Prototipe Simulasi</p>
                  <p>Bukan layanan darurat. Data tersimpan lokal di browser.</p>
                </div>
              </aside>

              {/* Mockup Main Area */}
              <div className="genz-canvas-bg p-5 sm:p-8 lg:col-span-9">
                {activeTab === 'beranda' && (
                  <div className="space-y-5">
                    <div className="rounded-[22px] border-2 border-[#20332D] bg-white p-6">
                      <p className="text-xs font-bold text-[#15966B]">
                        Halo, selamat datang di RUANG AMAN — Berani Melapor, Aman dalam Penanganan.
                      </p>
                      <h3 className="font-display mt-1.5 text-xl font-extrabold text-[#20332D] sm:text-2xl">
                        Kamu Tidak Sendirian.{' '}
                        <span className="text-[#15966B]">Kami Siap Mendengarkan.</span>
                      </h3>
                      <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
                        Tempat aman buat siswa SMP dan SMA bercerita soal perundungan. Semua
                        laporan ditangani oleh tim independen RUANG AMAN.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#20332D] bg-[#EF5B5B] px-4 py-2.5 text-xs font-bold text-white shadow-[0_3px_0_#20332D]">
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          Buat Laporan
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#20332D] bg-[#F5C451] px-4 py-2.5 text-xs font-bold text-[#20332D] shadow-[0_3px_0_#20332D]">
                          <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                          Pantau Laporan
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      <div className="rounded-[18px] border-2 border-[#20332D] bg-[#E9F7F0] p-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#15966B] text-white">
                          <UserCheck className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <p className="font-display mt-3 text-sm font-extrabold text-[#20332D]">
                          Pilih Petugas
                        </p>
                        <p className="mt-1 text-xs text-[#20332D]/75">
                          Kenali keahlian konselor sebelum memilih preferensi pendamping.
                        </p>
                      </div>
                      <div className="rounded-[18px] border-2 border-[#20332D] bg-[#FEF3C7] p-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#F5C451] text-[#20332D]">
                          <ListChecks className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <p className="font-display mt-3 text-sm font-extrabold text-[#20332D]">
                          Pantau Progres
                        </p>
                        <p className="mt-1 text-xs text-[#20332D]/75">
                          Lacak status laporan dari diterima hingga evaluasi akhir.
                        </p>
                      </div>
                      <div className="rounded-[18px] border-2 border-[#20332D] bg-[#EDE9FE] p-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#5B4CF5] text-white">
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <p className="font-display mt-3 text-sm font-extrabold text-[#20332D]">
                          Komunikasi Aman
                        </p>
                        <p className="mt-1 text-xs text-[#20332D]/75">
                          Berdiskusi tenang dengan petugas yang sudah ditugaskan.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'formulir' && (
                  <div className="rounded-[22px] border-2 border-[#20332D] bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#20332D]/10 pb-4">
                      <div>
                        <p className="text-xs font-bold text-[#15966B]">Formulir Pelaporan</p>
                        <h3 className="font-display mt-0.5 text-lg font-extrabold text-[#20332D]">
                          Laporkan Kejadian dengan Nyaman
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#20332D]/65">
                        Langkah 1 · Isi & Tinjau Ringkasan
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-bold text-[#20332D]/75">Kategori Bullying</p>
                        <div className="mt-1.5 rounded-xl border-2 border-[#20332D] bg-[#E9F7F0] px-3.5 py-2.5 text-sm font-bold text-[#0B6249]">
                          Bullying verbal
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#20332D]/75">Mode Identitas</p>
                        <div className="mt-1.5 rounded-xl border-2 border-[#20332D] bg-[#FEF3C7] px-3.5 py-2.5 text-sm font-bold text-[#20332D]">
                          Identitas Samaran
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-bold text-[#20332D]/75">Lokasi Kejadian</p>
                        <div className="mt-1.5 rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3.5 py-2.5 text-sm font-medium text-[#20332D]">
                          Koridor Lantai 2 Dekat Ruang Perpustakaan
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-bold text-[#20332D]/75">Kronologi Kejadian</p>
                        <div className="mt-1.5 rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] p-3.5 text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
                          Selama dua minggu terakhir saat jam istirahat di area koridor, beberapa
                          teman berulang kali melontarkan ejekan yang membuat pelapor merasa cemas.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'pantau' && (
                  <div className="rounded-[22px] border-2 border-[#20332D] bg-gradient-to-br from-[#15966B] to-[#0B6249] p-6 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-[#FEF3C7]">
                          RA-2026-002
                        </p>
                        <h3 className="font-display mt-0.5 text-lg font-extrabold text-white">
                          Linimasa Penanganan · Cyberbullying
                        </h3>
                      </div>
                      <span className="rounded-xl border-2 border-[#20332D] bg-white px-3 py-1 text-xs font-bold text-[#20332D]">
                        Petugas: Raka Mahendra, S.Kom.
                      </span>
                    </div>

                    <ol className="space-y-2.5">
                      {TIMELINE_STAGES.map((stage, index) => {
                        const completed = index <= 2;
                        const current = index === 2;
                        return (
                          <li
                            key={stage}
                            className={`flex items-center justify-between rounded-2xl border-2 border-[#20332D] px-4 py-2.5 text-xs sm:text-sm ${
                              current
                                ? 'bg-[#FEF3C7] font-extrabold text-[#20332D]'
                                : completed
                                  ? 'bg-white font-semibold text-[#20332D]'
                                  : 'bg-white/85 text-[#20332D]/55'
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
                                  className="h-4 w-4 shrink-0 text-[#20332D]/40"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{stage}</span>
                            </div>
                            <span className="font-mono-tabular text-[11px] font-bold">
                              Tahap {index + 1}/6
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {activeTab === 'komunikasi' && (
                  <div className="rounded-[22px] border-2 border-[#20332D] bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#20332D]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#0EA5E9] text-xs font-extrabold text-white">
                          RM
                        </span>
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#20332D]">
                            Raka Mahendra, S.Kom.
                          </p>
                          <p className="text-xs font-medium text-[#20332D]/65">
                            Spesialis Perundungan Digital · Lembaga RUANG AMAN
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#15966B]">
                        RA-2026-002
                      </span>
                    </div>

                    <div className="mt-5 space-y-3 text-xs sm:text-sm">
                      <div className="max-w-lg rounded-2xl border-2 border-[#20332D] bg-[#F5F7F6] p-4 text-[#20332D]">
                        <p className="text-[11px] font-extrabold text-[#0B6249]">
                          Petugas Pendamping
                        </p>
                        <p className="mt-1 leading-relaxed">
                          Halo, terima kasih sudah berani bercerita. Kamu bisa ceritakan langkah
                          perlindungan apa yang paling membuatmu merasa aman saat ini.
                        </p>
                      </div>
                      <div className="ml-auto max-w-lg rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] p-4 text-[#0B6249]">
                        <p className="text-[11px] font-extrabold">Pelapor</p>
                        <p className="mt-1 leading-relaxed">
                          Saya ingin konten tersebut berhenti disebarkan dan dibantu langkah aman
                          tanpa membuat situasi kelas makin ramai.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border-2 border-[#20332D] bg-[#F5F7F6] px-4 py-2.5 text-xs text-[#20332D]/65">
                      <span>Tulis pesan lanjutan kepada petugas pendamping...</span>
                      <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[#20332D] bg-[#15966B] px-3 py-1.5 font-bold text-white">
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

        <div className="mt-4 flex flex-col gap-2 text-xs font-medium text-[#20332D]/75 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Shield className="h-4 w-4 shrink-0 text-[#15966B]" aria-hidden="true" />
            <span>{currentCaption}</span>
          </p>
          <p className="font-mono-tabular text-[#20332D]/60">
            Pratinjau antarmuka · Contoh ID laporan: RA-2026-002
          </p>
        </div>
      </div>
    </section>
  );
}
