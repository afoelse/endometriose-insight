import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, ArrowUpDown, Download } from 'lucide-react';
import Button from '../ui/Button.jsx';

const INVASIVE_ORDER = { low: 0, medium: 1, high: 2 };

export default function CostTable({ rows, onExportPdf }) {
  const { t } = useTranslation();
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [favorites, setFavorites] = useState(() => new Set());

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      let av = a[sortKey];
      let bv = b[sortKey];
      if (sortKey === 'invasiveness') {
        av = INVASIVE_ORDER[a.invasiveness];
        bv = INVASIVE_ORDER[b.invasiveness];
      }
      if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    // Favorites always float to top
    copy.sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));
    return copy;
  }, [rows, sortKey, sortDir, favorites]);

  const onSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const costColor = (value, thresholds) => {
    if (value <= thresholds[0]) return 'text-success';
    if (value <= thresholds[1]) return 'text-warning';
    return 'text-error';
  };

  const invasiveColor = {
    low: 'text-success',
    medium: 'text-warning',
    high: 'text-error',
  };

  const columns = [
    { key: 'name', label: t('calculator.colTreatment') },
    { key: 'gkvAnnual', label: t('calculator.colGkv') },
    { key: 'selfAnnual', label: t('calculator.colSelf') },
    { key: 'efficacyLabel', label: t('calculator.colEfficacy') },
    { key: 'onsetLabel', label: t('calculator.colOnset') },
    { key: 'invasiveness', label: t('calculator.colInvasive') },
    { key: 'recurrence', label: t('calculator.colRecurrence') },
    { key: 'coveredLabel', label: t('calculator.colCovered') },
  ];

  return (
    <div>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-bg-section text-left">
              <th className="p-3 w-8" aria-label="Favorite" />
              {columns.map((col) => (
                <th key={col.key} className="p-3 font-display font-semibold text-text whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    className="inline-flex items-center gap-1 hover:text-primary focus-visible:outline
                      focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                  >
                    {col.label}
                    <ArrowUpDown size={12} className={sortKey === col.key ? 'text-primary' : 'text-text-muted'} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id} className="border-t border-border hover:bg-bg-section/60">
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(row.id)}
                    aria-pressed={favorites.has(row.id)}
                    aria-label="Toggle favorite"
                    className="text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                  >
                    <Star size={16} fill={favorites.has(row.id) ? 'currentColor' : 'none'} />
                  </button>
                </td>
                <td className="p-3 font-medium text-text whitespace-nowrap">{row.name}</td>
                <td className={`p-3 font-mono whitespace-nowrap ${costColor(row.gkvAnnual, [100, 500])}`}>
                  €{row.gkvAnnual.toLocaleString()}
                </td>
                <td className={`p-3 font-mono whitespace-nowrap ${costColor(row.selfAnnual, [500, 2000])}`}>
                  €{row.selfAnnual.toLocaleString()}
                </td>
                <td className="p-3 whitespace-nowrap">{row.efficacyLabel}</td>
                <td className="p-3 whitespace-nowrap">{row.onsetLabel}</td>
                <td className={`p-3 whitespace-nowrap font-medium ${invasiveColor[row.invasiveness]}`}>
                  {t(`calculator.invasive.${row.invasiveness}`)}
                </td>
                <td className="p-3 whitespace-nowrap">{row.recurrence}</td>
                <td className="p-3 whitespace-nowrap">{row.coveredLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {onExportPdf && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onExportPdf}>
          <Download size={16} /> {t('calculator.exportPdf')}
        </Button>
      )}
    </div>
  );
}
