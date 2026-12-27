const PROOF_ITEMS = [
  {
    value: '21 merged upstream PRs',
    detail:
      '19 in Eclipse, Jakarta EE and the Spring ecosystem as of Dec 27, 2026',
  },
  {
    value: 'Eclipse GlassFish 8.0.5',
    detail: 'Credited by name in the official release notes',
  },
  {
    value: '14 external contributors',
    detail:
      '99 merged FinSim PRs through Dec 27, 2026, excluding bots',
  },
  {
    value: 'Jakarta Data TCK Runner',
    detail:
      'Run individual compatibility tests and compare results across Java runtimes',
  },
];

export default function ProofStrip() {
  return (
    <section aria-label="Verified proof points" className="bg-slate-950 border-t border-slate-900">
      <div className="container-width py-10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_ITEMS.map((item) => (
            <li key={item.value} className="border-l-2 border-brand-primary/40 pl-4">
              <p className="text-base font-bold text-slate-100">{item.value}</p>
              <p className="text-sm text-slate-400 leading-relaxed mt-1">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
