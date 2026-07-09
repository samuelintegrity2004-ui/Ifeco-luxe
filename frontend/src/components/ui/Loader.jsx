const Loader = ({ label = 'Loading' }) => (
  <div className="flex flex-col items-center justify-center py-24 gap-4">
    <div className="relative h-10 w-10">
      <div className="absolute inset-0 rounded-full border border-ink/10" />
      <div className="absolute inset-0 rounded-full border-t border-amber animate-spin" />
    </div>
    <p className="eyebrow">{label}</p>
  </div>
);

export default Loader;
