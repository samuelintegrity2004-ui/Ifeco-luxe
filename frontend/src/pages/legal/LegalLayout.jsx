const LegalLayout = ({ title, updated, children }) => (
  <div className="container-page py-20 max-w-3xl mx-auto">
    <p className="eyebrow mb-3">Legal</p>
    <h1 className="font-display text-4xl sm:text-5xl text-ink mb-3">{title}</h1>
    <p className="text-ink/40 text-sm mb-14">Last updated: {updated}</p>
    <div className="space-y-8">{children}</div>
  </div>
);

export default LegalLayout;
