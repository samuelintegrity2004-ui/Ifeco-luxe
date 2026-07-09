import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { orderApi } from '../../api/orderApi';
import { formatNaira, formatDate } from '../../utils/format';
import Loader from '../../components/ui/Loader';

const steps = ['pending', 'processing', 'shipped', 'delivered'];

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    orderApi.getOne(id).then(({ data }) => setOrder(data.order)).catch(() => {});
  }, [id]);

  if (!order) return <Loader label="Loading order" />;

  const currentStep = steps.indexOf(order.status);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h2 className="font-display text-2xl">{order.orderNumber}</h2>
          <p className="text-ink/40 text-sm">Placed on {formatDate(order.createdAt)}</p>
        </div>
      </div>

      {order.status !== 'cancelled' && order.status !== 'failed' && (
        <div className="flex items-center mb-12">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className={`h-3 w-3 rounded-full ${i <= currentStep ? 'bg-amber' : 'bg-ink/15'}`} />
              {i < steps.length - 1 && (
                <div className={`h-px flex-1 ${i < currentStep ? 'bg-amber' : 'bg-ink/15'}`} />
              )}
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-between text-[11px] uppercase tracking-widest2 text-ink/40 -mt-10 mb-12">
        {steps.map((s) => <span key={s}>{s}</span>)}
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-12">
        <div>
          <h3 className="eyebrow mb-4">Items</h3>
          <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
            {order.items.map((item) => (
              <div key={item.product} className="flex gap-4 py-4">
                <img src={item.image} alt={item.name} className="h-16 w-16 object-cover bg-bone/30" />
                <div className="flex-1 flex justify-between">
                  <div>
                    <p className="text-sm text-ink">{item.name}</p>
                    <p className="text-xs text-ink/40">Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm text-ink">{formatNaira(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="eyebrow mb-3">Shipping Address</h3>
            <p className="text-sm text-ink/70 leading-relaxed">
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.line1} {order.shippingAddress.line2}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state}<br />
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}<br />
              {order.shippingAddress.phone}
            </p>
          </div>
          <div>
            <h3 className="eyebrow mb-3">Payment Summary</h3>
            <div className="text-sm space-y-1.5">
              <div className="flex justify-between text-ink/60"><span>Subtotal</span><span>{formatNaira(order.itemsPrice)}</span></div>
              <div className="flex justify-between text-ink/60"><span>Discount</span><span>-{formatNaira(order.discountAmount)}</span></div>
              <div className="flex justify-between text-ink/60"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : formatNaira(order.shippingPrice)}</span></div>
              <div className="flex justify-between text-ink/60"><span>Tax</span><span>{formatNaira(order.taxPrice)}</span></div>
              <div className="flex justify-between font-medium text-ink pt-2 border-t border-ink/10"><span>Total</span><span>{formatNaira(order.totalPrice)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
