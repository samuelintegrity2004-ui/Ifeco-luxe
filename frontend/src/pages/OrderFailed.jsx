import { Link, useParams } from 'react-router-dom';
import { XCircle } from 'lucide-react';

const OrderFailed = () => {
  const { id } = useParams();
  return (
    <div className="container-page py-24 max-w-lg mx-auto text-center">
      <XCircle size={52} className="text-ink/40 mx-auto mb-6" strokeWidth={1.2} />
      <h1 className="font-display text-4xl text-ink mb-3">Payment Failed</h1>
      <p className="text-ink/60 mb-10">
        We couldn't process payment for this order. No charge was made. You can try again from your order history.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to={`/payment/${id}`} className="btn-primary">Try Again</Link>
        <Link to="/contact" className="btn-outline">Contact Support</Link>
      </div>
    </div>
  );
};

export default OrderFailed;
