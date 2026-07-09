import LegalLayout from './LegalLayout';

const Terms = () => (
  <LegalLayout title="Terms & Conditions" updated="July 2026">
    <section>
      <h2 className="font-display text-2xl mb-3">Use of Site</h2>
      <p className="text-ink/60 leading-relaxed">
        By using this site, you agree to use it only for lawful purposes and in a way that
        does not infringe the rights of others or restrict their use of the site.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Orders & Pricing</h2>
      <p className="text-ink/60 leading-relaxed">
        All prices are listed in Nigerian Naira (₦) and are subject to change without
        notice. We reserve the right to refuse or cancel any order for reasons including
        product availability, errors in pricing, or suspected fraud.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Intellectual Property</h2>
      <p className="text-ink/60 leading-relaxed">
        All content on this site, including product formulations, photography, and copy,
        is the property of Ifeco Luxe and may not be reproduced without permission.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Limitation of Liability</h2>
      <p className="text-ink/60 leading-relaxed">
        Ifeco Luxe is not liable for any indirect or consequential loss arising from the
        use of, or inability to use, this site or its products.
      </p>
    </section>
  </LegalLayout>
);

export default Terms;
