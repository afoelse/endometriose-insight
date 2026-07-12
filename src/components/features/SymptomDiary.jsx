import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, ShieldCheck } from 'lucide-react';
import symptomsData from '../../data/symptoms.json';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import usePDFExport from '../../hooks/usePDFExport.js';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import DiaryChart from './DiaryChart.jsx';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function SymptomDiary() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const exportPdf = usePDFExport();
  const containerRef = useRef(null);

  const [entries, setEntries] = useLocalStorage('endo_diary_entries', {});
  const [selectedDate, setSelectedDate] = useState(todayKey());

  const now = new Date(selectedDate);
  const year = now.getFullYear();
  const month = now.getMonth();

  const current = entries[selectedDate] || { pain: 5, symptoms: [], medication: '', notes: '', bleeding: 0 };

  const updateEntry = (patch) => {
    setEntries((e) => ({ ...e, [selectedDate]: { ...current, ...patch } }));
  };

  const toggleSymptom = (id) => {
    const symptoms = current.symptoms.includes(id)
      ? current.symptoms.filter((s) => s !== id)
      : [...current.symptoms, id];
    updateEntry({ symptoms });
  };

  const monthEntries = useMemo(() => {
    return Object.entries(entries).filter(([key]) => key.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));
  }, [entries, year, month]);

  return (
    <div ref={containerRef}>
      <div className="flex items-start gap-2 text-sm text-success bg-success/10 border border-success/30 rounded-md p-3 mb-6">
        <ShieldCheck size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">{t('tools.diary.privacyNote')}</p>
          <p className="text-text-muted text-xs mt-0.5">{t('tools.diary.privacyDetail')}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[320px_1fr] gap-6">
        <Card>
          <label className="block text-sm font-display font-medium text-text mb-1" htmlFor="diary-date">
            {t('tools.diary.today')}
          </label>
          <input
            id="diary-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={todayKey()}
            className="w-full mb-4 rounded-md border border-border p-2 text-sm focus-visible:outline
              focus-visible:outline-2 focus-visible:outline-primary"
          />

          <label className="block text-sm font-display font-medium text-text mb-1" htmlFor="pain-level">
            {t('tools.diary.painLevel')}: {current.pain}
          </label>
          <input
            id="pain-level"
            type="range"
            min={1}
            max={10}
            value={current.pain}
            onChange={(e) => updateEntry({ pain: Number(e.target.value) })}
            className="w-full accent-primary mb-4"
          />

          <p className="text-sm font-display font-medium text-text mb-1">{t('tools.diary.symptoms')}</p>
          <div className="space-y-1 mb-4 max-h-36 overflow-y-auto">
            {symptomsData.symptomCards.map((s) => (
              <label key={s.id} className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={current.symptoms.includes(s.id)}
                  onChange={() => toggleSymptom(s.id)}
                  className="accent-primary w-3.5 h-3.5"
                />
                {s.name[lang]}
              </label>
            ))}
          </div>

          <label className="block text-sm font-display font-medium text-text mb-1" htmlFor="medication">
            {t('tools.diary.medication')}
          </label>
          <input
            id="medication"
            type="text"
            value={current.medication}
            onChange={(e) => updateEntry({ medication: e.target.value })}
            className="w-full mb-4 rounded-md border border-border p-2 text-sm focus-visible:outline
              focus-visible:outline-2 focus-visible:outline-primary"
          />

          <label className="block text-sm font-display font-medium text-text mb-1" htmlFor="bleeding">
            {t('tools.diary.bleeding')}: {current.bleeding}
          </label>
          <input
            id="bleeding"
            type="range"
            min={0}
            max={5}
            value={current.bleeding}
            onChange={(e) => updateEntry({ bleeding: Number(e.target.value) })}
            className="w-full accent-accent mb-4"
          />

          <label className="block text-sm font-display font-medium text-text mb-1" htmlFor="notes">
            {t('tools.diary.notes')}
          </label>
          <textarea
            id="notes"
            rows={3}
            value={current.notes}
            onChange={(e) => updateEntry({ notes: e.target.value })}
            className="w-full rounded-md border border-border p-2 text-sm focus-visible:outline
              focus-visible:outline-2 focus-visible:outline-primary"
          />
        </Card>

        <Card>
          {monthEntries.length === 0 ? (
            <p className="text-sm text-text-muted mb-4">{t('tools.diary.noEntries')}</p>
          ) : null}
          <DiaryChart entries={entries} year={year} month={month} />
          <Button variant="outline" size="sm" className="mt-6" onClick={() => exportPdf(containerRef, 'symptom-tagebuch.pdf')}>
            <Download size={16} /> {t('tools.diary.exportPdf')}
          </Button>
        </Card>
      </div>
    </div>
  );
}
