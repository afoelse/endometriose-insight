import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, RotateCcw } from 'lucide-react';
import diagnosticsData from '../../data/diagnostics.json';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import usePDFExport from '../../hooks/usePDFExport.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';

const SECTIONS = [
  { key: 'before', items: diagnosticsData.checklist.before, labelKey: 'diagnostics.checklistBefore' },
  { key: 'during', items: diagnosticsData.checklist.during, labelKey: 'diagnostics.checklistDuring' },
  { key: 'after', items: diagnosticsData.checklist.after, labelKey: 'diagnostics.checklistAfter' },
];

export default function Checklist({ extended = false }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const exportPdf = usePDFExport();
  const containerRef = useRef(null);

  const [checked, setChecked] = useLocalStorage('endo_checklist_checked', {});
  const [todayFocus, setTodayFocus] = useLocalStorage('endo_checklist_focus', '');
  const [afterNotes, setAfterNotes] = useLocalStorage('endo_checklist_notes', '');
  const [nextAppointment, setNextAppointment] = useLocalStorage('endo_checklist_next', '');

  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  const reset = () => {
    setChecked({});
    setTodayFocus('');
    setAfterNotes('');
    setNextAppointment('');
  };

  return (
    <div ref={containerRef}>
      <div className="grid md:grid-cols-3 gap-6">
        {SECTIONS.map((section) => (
          <Card key={section.key}>
            <p className="font-display font-semibold text-text mb-3">{t(section.labelKey)}</p>
            <ul className="space-y-2">
              {section.items.map((item, idx) => {
                const id = `${section.key}-${idx}`;
                return (
                  <li key={id}>
                    <label className="flex items-start gap-2 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!checked[id]}
                        onChange={() => toggle(id)}
                        className="accent-primary w-4 h-4 mt-0.5 shrink-0"
                      />
                      <span className={checked[id] ? 'line-through text-text-muted' : 'text-text'}>
                        {item[lang]}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>

      {extended && (
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <Card>
            <label className="block font-display font-semibold text-text mb-2 text-sm" htmlFor="today-focus">
              {t('tools.checklist.todayFocus')}
            </label>
            <textarea
              id="today-focus"
              rows={4}
              value={todayFocus}
              onChange={(e) => setTodayFocus(e.target.value)}
              className="w-full rounded-md border border-border p-2 text-sm focus-visible:outline
                focus-visible:outline-2 focus-visible:outline-primary"
            />
          </Card>
          <Card>
            <label className="block font-display font-semibold text-text mb-2 text-sm" htmlFor="after-notes">
              {t('tools.checklist.afterNotes')}
            </label>
            <textarea
              id="after-notes"
              rows={4}
              value={afterNotes}
              onChange={(e) => setAfterNotes(e.target.value)}
              className="w-full rounded-md border border-border p-2 text-sm focus-visible:outline
                focus-visible:outline-2 focus-visible:outline-primary"
            />
          </Card>
          <Card className="md:col-span-2">
            <label className="block font-display font-semibold text-text mb-2 text-sm" htmlFor="next-appt">
              {t('tools.checklist.nextAppointment')}
            </label>
            <input
              id="next-appt"
              type="datetime-local"
              value={nextAppointment}
              onChange={(e) => setNextAppointment(e.target.value)}
              className="rounded-md border border-border p-2 text-sm focus-visible:outline
                focus-visible:outline-2 focus-visible:outline-primary"
            />
          </Card>
        </div>
      )}

      {extended && (
        <div className="flex gap-3 mt-6">
          <Button variant="outline" size="sm" onClick={() => exportPdf(containerRef, 'arztgespraech-checkliste.pdf')}>
            <Download size={16} /> {t('tools.checklist.exportPdf')}
          </Button>
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw size={16} /> {t('tools.checklist.reset')}
          </Button>
        </div>
      )}
    </div>
  );
}
