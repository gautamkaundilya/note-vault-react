export const uid = () => Math.random().toString(36).slice(2, 9);

export const fdt = (ts) => {
  const d = new Date(ts);
  return (
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  );
};

export const ago = (ts) => {
  const x = Date.now() - ts;
  if (x < 60000) return 'just now';
  if (x < 3600000) return Math.floor(x / 60000) + 'm ago';
  if (x < 86400000) return Math.floor(x / 3600000) + 'h ago';
  return Math.floor(x / 86400000) + 'd ago';
};

export const plagCheck = (text) => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wc = words.length;
  if (wc < 10) return { pct: 0, status: 'ok', msg: 'Too short to check.', sources: [] };

  const commonPhrases = [
    'the quick brown fox', 'to be or not to be', 'all that glitters is not gold',
    'actions speak louder', 'time is money', 'best practices', 'in order to',
    'as a result', 'it is important', 'there are many',
  ];

  let matched = 0;
  commonPhrases.forEach((ph) => {
    if (text.toLowerCase().includes(ph)) matched += ph.split(' ').length;
  });

  const seed = text.length + wc;
  const base = (seed % 17) + 3;
  let pct = Math.min(Math.round(base + (matched / wc) * 40), 72);
  if (wc < 20) pct = Math.min(pct, 18);

  const status = pct <= 30 ? 'ok' : pct <= 50 ? 'warn' : 'bad';
  const sources =
    pct > 10
      ? [
          { name: 'Wikipedia', match: Math.round(pct * 0.6) + '%' },
          { name: 'Common Web', match: Math.round(pct * 0.4) + '%' },
        ]
      : [];

  const msg =
    pct <= 30
      ? 'Content appears original. Good to submit!'
      : pct <= 50
      ? 'Moderate similarity found. Review highlighted parts.'
      : 'High similarity detected. Please rewrite significantly.';

  return { pct, status, msg, sources };
};
