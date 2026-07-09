import LegalLayout from './LegalLayout';

const ShippingPolicy = () => (
  <LegalLayout title="Shipping Policy" updated="July 2026">
    <section>
      <h2 className="font-display text-2xl mb-3">Delivery Times</h2>
      <p className="text-ink/60 leading-relaxed">
        Orders within Nigeria are typically delivered within 2-5 business days. International
        orders may take 7-14 business days depending on destination and customs processing.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Shipping Rates</h2>
      <p className="text-ink/60 leading-relaxed">
        A flat rate of ₦2,500 applies to all domestic orders under ₦50,000. Orders above
        that threshold ship free. International shipping rates are calculated at checkout.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Order Tracking</h2>
      <p className="text-ink/60 leading-relaxed">
        Once your order ships, you'll receive a tracking link by email. You can also view
        live order status from your Account → Order History at any time.
      </p>
    </section>
  </LegalLayout>
);

export default ShippingPolicy;
