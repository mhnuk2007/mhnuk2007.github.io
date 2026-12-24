const PROOF_ITEMS = [
  {
    value: '19 merged upstream PRs',
    detail:
      'Eclipse, Jakarta EE and Spring-ecosystem projects (December 2026)',
  },
  {
    value: 'Eclipse GlassFish 8.0.5',
    detail: 'Credited by name in the official release notes',
  },
  {
    value: '8,634 officers / 24 seniority lists',
    detail:
      'Independent College Teachers Seniority Portal — not an official Government of Sindh website',
  },
  {
    value: 'FinSim live demo (pre-alpha)',
    detail:
      'Financial-network simulator with synthetic data only — not a production payment system',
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
