import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

const PAIN_COLORS = ['#F0EBF8', '#DDD6F0', '#B49DD4', '#7C5CBF', '#5A3D9A'];

function painColor(pain) {
  if (pain == null) return PAIN_COLORS[0];
  if (pain <= 2) return PAIN_COLORS[1];
  if (pain <= 5) return PAIN_COLORS[2];
  if (pain <= 7) return PAIN_COLORS[3];
  return PAIN_COLORS[4];
}

export default function DiaryChart({ entries, year, month }) {
  const { t } = useTranslation();
  const total = daysInMonth(year, month);

  const lineData = useMemo(() => {
    return Array.from({ length: total }, (_, i) => {
      const day = i + 1;
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      return { day, pain: entries[key]?.pain ?? null };
    });
  }, [entries, total, year, month]);

  return (
    <div>
      <p className="font-display font-semibold text-text mb-3">{t('tools.diary.chartTitle')}</p>
      <div className="h-56 w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
            <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
            <Tooltip
              contentStyle={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Line type="monotone" dataKey="pain" stroke="var(--color-primary)" strokeWidth={2} connectNulls dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-7 gap-1.5" role="img" aria-label="Pain heatmap calendar">
        {Array.from({ length: total }, (_, i) => {
          const day = i + 1;
          const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const pain = entries[key]?.pain;
          return (
            <div
              key={key}
              title={`${day}: ${pain ?? '—'}`}
              className="aspect-square rounded-sm flex items-center justify-center text-[10px] font-mono text-text-muted"
              style={{ backgroundColor: painColor(pain) }}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
