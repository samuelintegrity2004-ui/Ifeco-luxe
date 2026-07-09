import LegalLayout from './LegalLayout';

const RefundPolicy = () => (
  <LegalLayout title="Refund Policy" updated="July 2026">
    <section>
      <h2 className="font-display text-2xl mb-3">Returns Window</h2>
      <p className="text-ink/60 leading-relaxed">
        Unopened, unused products may be returned within 30 days of delivery for a full
        refund to your original payment method.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Opened Products</h2>
      <p className="text-ink/60 leading-relaxed">
        Due to the nature of skincare, opened products can only be returned if they arrived
        damaged, defective, or significantly different from what was ordered.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">How to Request a Refund</h2>
      <p className="text-ink/60 leading-relaxed">
        Contact hello@ifecoluxe.com with your order number and reason for return. We'll send
        a prepaid return label and process your refund within 5 business days of receipt.
      </p>
    </section>
  </LegalLayout>
);

export default RefundPolicy;
