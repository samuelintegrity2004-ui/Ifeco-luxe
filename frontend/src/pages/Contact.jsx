import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success('Message sent — we\'ll reply within 1 business day');
      setForm({ name: '', email: '', message: '' });
      setSending(false);
    }, 900);
  };

  return (
    <div className="container-page py-20">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow mb-3">Get in Touch</p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight mb-6">
            We'd love to hear from you.
          </h1>
          <p className="text-ink/60 leading-relaxed mb-10 max-w-md">
            Questions about a formula, an order, or a partnership — our team reads every message.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin size={18} className="text-amber mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-sm text-ink">Studio Address</p>
                <p className="text-sm text-ink/50">14 Enugu Road, Nsukka, Enugu State, Nigeria</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone size={18} className="text-amber mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-sm text-ink">Phone</p>
                <p className="text-sm text-ink/50">09151277509</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail size={18} className="text-amber mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-sm text-ink">Email</p>
                <p className="text-sm text-ink/50">samuelintegrity2004@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input required placeholder="Your name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" />
          <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="input-field" />
          <textarea required rows={6} placeholder="How can we help?" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="input-field" />
          <button type="submit" disabled={sending} className="btn-primary w-full">
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
