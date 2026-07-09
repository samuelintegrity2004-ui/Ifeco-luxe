import { Link } from 'react-router-dom';

const EmptyState = ({ title, description, actionLabel, actionTo }) => (
  <div className="flex flex-col items-center justify-center text-center py-24 px-6">
    <h3 className="font-display text-3xl text-ink mb-3">{title}</h3>
    <p className="text-ink/60 max-w-md mb-8">{description}</p>
    {actionLabel && actionTo && (
      <Link to={actionTo} className="btn-primary">
        {actionLabel}
      </Link>
    )}
  </div>
);

export default EmptyState;
