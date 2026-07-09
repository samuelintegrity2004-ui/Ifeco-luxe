import LegalLayout from './LegalLayout';

const PrivacyPolicy = () => (
  <LegalLayout title="Privacy Policy" updated="July 2026">
    <section>
      <h2 className="font-display text-2xl mb-3">Information We Collect</h2>
      <p className="text-ink/60 leading-relaxed">
        We collect information you provide directly — such as your name, email, shipping
        address, and order history — along with basic usage data to help us improve the
        site and prevent fraud.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">How We Use Your Information</h2>
      <p className="text-ink/60 leading-relaxed">
        Your information is used to process orders, provide customer support, personalise
        product recommendations, and send order updates or marketing you've opted into.
        We never sell your personal data to third parties.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Data Security</h2>
      <p className="text-ink/60 leading-relaxed">
        Passwords are hashed and never stored in plain text. Payment details are processed
        by PCI-compliant third-party gateways and are never stored on our servers.
      </p>
    </section>
    <section>
      <h2 className="font-display text-2xl mb-3">Your Rights</h2>
      <p className="text-ink/60 leading-relaxed">
        You may request access to, correction of, or deletion of your personal data at any
        time by contacting hello@ifecoluxe.com.
      </p>
    </section>
  </LegalLayout>
);

export default PrivacyPolicy;
