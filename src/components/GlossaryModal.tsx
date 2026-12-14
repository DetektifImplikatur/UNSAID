import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { GLOSSARY_DATA, GlossaryEntry } from '../data/glossaryData';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: Array<'Semua' | GlossaryEntry['category']> = [
  'Semua',
  'Maksim Grice',
  'Pelanggaran Maksim',
  'Jenis Implikatur',
  'Relevance Theory',
  'Prinsip Kesantunan',
  'Neo-Gricean',
];

export default function GlossaryModal({ isOpen, onClose }: GlossaryModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | GlossaryEntry['category']>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_DATA.filter((entry) => {
      const matchesCat = selectedCategory === 'Semua' || entry.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.scholar.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050914]/80 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-4xl max-h-[88dvh] flex flex-col bg-[#0F172A] border border-[#2A3954] rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#24324D] bg-[#131D33] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <BookOpen className="w-5 h-5 text-[#D4A359] shrink-0" aria-hidden="true" />
            <h2
              id="glossary-modal-title"
              className="font-display text-lg sm:text-xl font-semibold text-[#FAF6EC] truncate"
            >
              Kamus Saku Teori Pragmatik
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-lg text-[#CBD5E1] hover:text-[#FAF6EC] hover:bg-[#1E2B45] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] cursor-pointer"
            aria-label="Tutup Kamus Saku"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#24324D] space-y-3 bg-[#0F172A] shrink-0">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari istilah: flouting, skalar, cognitive effect, tact maxim..."
              className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-lg bg-[#162033] border border-[#2A3954] text-sm text-[#FAF6EC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#D4A359]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4A359] text-[#0B1120] font-semibold'
                      : 'bg-[#162033] text-[#CBD5E1] border border-[#2A3954] hover:border-[#D4A359]/50 hover:text-[#FAF6EC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Entries List */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-[#CBD5E1]">
                Tidak ada istilah pragmatik yang cocok dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSearchQuery('');
                }}
                className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#162033] border border-[#2A3954] text-sm font-medium text-[#D4A359] hover:bg-[#1E2B45] transition-colors cursor-pointer"
              >
                Tampilkan Semua Istilah
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="min-w-0 break-words bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="text-xs font-medium text-[#6B5B3E] flex flex-wrap items-center gap-1.5">
                      <span>{entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.scholar}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#111827] leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-[#374151] leading-relaxed">{entry.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E5DEC9] text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    <span className="font-semibold text-[#1C1917]">Contoh: </span>
                    {entry.example}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
