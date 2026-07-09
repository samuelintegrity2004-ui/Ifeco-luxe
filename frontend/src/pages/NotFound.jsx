import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container-page py-32 text-center">
    <p className="font-display text-8xl text-amber/50 mb-4">404</p>
    <h1 className="font-display text-4xl text-ink mb-4">This page has wandered off.</h1>
    <p className="text-ink/50 mb-10 max-w-md mx-auto">
      The page you're looking for doesn't exist or may have moved. Let's get you back on track.
    </p>
    <Link to="/" className="btn-primary">Back to Home</Link>
  </div>
);

export default NotFound;
