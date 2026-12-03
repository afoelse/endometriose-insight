// Menu follows the reader's journey: understand → treat → take action.
export const NAV_GROUPS = [
  {
    key: 'understand',
    items: [
      { to: '/was-ist-endometriose', key: 'whatIs' },
      { to: '/zahlen', key: 'facts' },
      { to: '/diagnostik', key: 'diagnostics' },
      { to: '/artikel', key: 'articles' },
    ],
  },
  {
    key: 'treat',
    items: [
      { to: '/behandlungen', key: 'treatments' },
      { to: '/ernaehrung', key: 'nutrition' },
      { to: '/produkte', key: 'products' },
      { to: '/kostenrechner', key: 'costCalc' },
    ],
  },
  {
    key: 'act',
    items: [
      { to: '/tools?tool=symptomChecker', key: 'symptomCheck' },
      { to: '/tools?tool=diary', key: 'diary' },
      { to: '/tools?tool=checklist', key: 'doctorPrep' },
      { to: '/tools?tool=decisionTree', key: 'decision' },
      { to: '/tools?tool=resources', key: 'help' },
    ],
  },
  { key: 'faq', to: '/faq' },
];

/** Suggested next page after each content page (guides readers onward). */
export const NEXT_STEPS = {
  '/was-ist-endometriose': ['/zahlen', '/diagnostik'],
  '/zahlen': ['/tools?tool=symptomChecker', '/was-ist-endometriose'],
  '/diagnostik': ['/tools?tool=checklist', '/behandlungen'],
  '/artikel': ['/tools?tool=symptomChecker', '/behandlungen'],
  '/behandlungen': ['/tools?tool=decisionTree', '/kostenrechner'],
  '/ernaehrung': ['/produkte', '/tools?tool=diary'],
  '/produkte': ['/ernaehrung', '/behandlungen'],
  '/kostenrechner': ['/behandlungen', '/tools?tool=decisionTree'],
  '/tools': ['/artikel', '/behandlungen'],
  '/faq': ['/artikel', '/tools?tool=symptomChecker'],
};

export function findNavItem(to) {
  for (const g of NAV_GROUPS) {
    const item = g.items?.find((i) => i.to === to);
    if (item) return { ...item, group: g.key };
  }
  return null;
}

export function isItemActive(to, location) {
  const [path, query] = to.split('?');
  if (location.pathname !== path && !location.pathname.startsWith(`${path}/`)) return false;
  if (!query) return true;
  const want = new URLSearchParams(query);
  const have = new URLSearchParams(location.search);
  const key = [...want.keys()][0];
  return (have.get(key) || 'symptomChecker') === want.get(key);
}
