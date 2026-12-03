import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, ShieldCheck } from 'lucide-react';
import symptomsData from '../../data/symptoms.json';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import usePDFExport from '../../hooks/usePDFExport.js';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import DiaryChart from './DiaryChart.jsx';
import PainScale, { painLevel } from './PainScale.jsx';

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

  // Monthly summary: translates logged numbers into comparable statements.
  const stats = useMemo(() => {
    const pains = monthEntries.map(([, e]) => e.pain ?? 0);
    if (!pains.length) return null;
    const avg = pains.reduce((a, b) => a + b, 0) / pains.length;
    const strong = pains.filter((p) => p >= 7).length;
    const painDays = pains.filter((p) => p >= 4).length;
    const withMeds = monthEntries.filter(([, e]) => e.medication?.trim()).length;
    return { avg, strong, painDays, withMeds, logged: pains.length };
  }, [monthEntries]);

  const S = lang === 'en'
    ? { title: 'This month at a glance', avg: 'Average pain', strong: 'Days ≥ 7 (severe)', pain: 'Days ≥ 4 (limiting)', meds: 'Days with medication', of: 'of', logged: 'logged days',
        hint: (st) => st.strong >= 3 || st.painDays >= 6
          ? 'Several days with limiting or severe pain. Show this overview to your doctor – that is exactly the kind of pattern worth investigating.'
          : 'Few days with limiting pain this month. Keep logging – patterns usually become visible after 2–3 cycles.' }
    : { title: 'Dein Monat im Überblick', avg: 'Ø Schmerz', strong: 'Tage ≥ 7 (stark)', pain: 'Tage ≥ 4 (einschränkend)', meds: 'Tage mit Medikamenten', of: 'von', logged: 'erfassten Tagen',
        hint: (st) => st.strong >= 3 || st.painDays >= 6
          ? 'Mehrere Tage mit einschränkenden oder starken Schmerzen. Zeig diese Übersicht deiner Ärztin – genau solche Muster sind abklärungswürdig.'
          : 'Diesen Monat wenige Tage mit einschränkenden Schmerzen. Bleib dran – Muster werden meist nach 2–3 Zyklen sichtbar.' };

  return (
    <div ref={containerRef}>
      <div className="flex items-start gap-2 text-sm text-success bg-success/10 border border-success/30 rounded-md p-3 mb-6">
        <ShieldCheck size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">{t('tools.diary.privacyNote')}</p>
          <p className="text-text-muted text-xs mt-0.5">{t('tools.diary.privacyDetail')}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[400px_1fr] gap-6">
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

          <p className="block text-sm font-display font-medium text-text mb-2">{t('tools.diary.painLevel')}</p>
          <div className="mb-6">
            <PainScale compact value={current.pain} onChange={(v) => updateEntry({ pain: v })} label={t('tools.diary.painLevel')} />
          </div>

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
          {stats && (
            <div className="mb-8">
              <h4 className="mb-4 font-display text-lg font-bold">{S.title}</h4>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-md p-4 text-white" style={{ background: painLevel(Math.round(stats.avg)).color }}>
                  <p className="font-display text-3xl font-extrabold">{stats.avg.toFixed(1).replace('.', lang === 'en' ? '.' : ',')}</p>
                  <p className="text-xs opacity-90">{S.avg} · {painLevel(Math.round(stats.avg)).label[lang]}</p>
                </div>
                {[[stats.strong, S.strong], [stats.painDays, S.pain], [stats.withMeds, S.meds]].map(([v, l]) => (
                  <div key={l} className="rounded-md bg-bg-section p-4">
                    <p className="font-display text-3xl font-extrabold">{v}<span className="text-base text-text-muted"> / {stats.logged}</span></p>
                    <p className="text-xs text-text-muted">{l}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                      <div className="h-full bg-primary" style={{ width: `${(v / stats.logged) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-md bg-primary-soft p-4 text-sm">{S.hint(stats)}</p>
            </div>
          )}
          <DiaryChart entries={entries} year={year} month={month} />
          <Button variant="outline" size="sm" className="mt-6" onClick={() => exportPdf(containerRef, 'symptom-tagebuch.pdf')}>
            <Download size={16} /> {t('tools.diary.exportPdf')}
          </Button>
        </Card>
      </div>
    </div>
  );
}
