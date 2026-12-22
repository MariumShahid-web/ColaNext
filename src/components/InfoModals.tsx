import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { OrderRecord, formatPkr, validateEmail } from '../utils/cart';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalShell({ title, onClose, children }: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-[#2C0C18]/55 backdrop-blur-[2px]"
      />
      <div className="animate-modal-in relative z-10 w-full max-w-lg bg-[#FCFCFC] text-[#2C0C18] rounded-sm shadow-2xl p-6 md:p-8 max-h-[88vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2C0C18]/12">
          <h2 className="font-display font-black text-2xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-sm flex items-center justify-center hover:bg-[#E8E3DE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function TeamsModal({ onClose }: { onClose: () => void }) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('10–25 crates / month');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (company.trim().length < 2) {
      setError('Please enter your company, café, or event name.');
      return;
    }
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <ModalShell title="ColaNext for Teams" onClose={onClose}>
      {sent ? (
        <div className="flex flex-col items-start gap-3 py-4">
          <CheckCircle2 className="w-8 h-8 text-[#0E7F3A]" />
          <h3 className="font-display font-bold text-xl">Request received</h3>
          <p className="text-sm text-[#2C0C18]/75">
            Our wholesale desk will email custom crate pricing to <strong>{email}</strong> for {company}.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-2 px-6 py-2.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-[#2C0C18]/75">
            Stock offices, cafés, restaurants, or events with direct wholesale pricing on Cola Next, Fizup Next, Fizup Zero, and Rango Next.
          </p>
          <div>
            <label htmlFor="tm-company" className="block text-xs font-semibold mb-1.5">
              Business or Event Name
            </label>
            <input
              id="tm-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Karachi Roast House"
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
            />
          </div>
          <div>
            <label htmlFor="tm-email" className="block text-xs font-semibold mb-1.5">
              Work Email
            </label>
            <input
              id="tm-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="orders@company.com"
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
            />
          </div>
          <div>
            <label htmlFor="tm-volume" className="block text-xs font-semibold mb-1.5">
              Estimated Volume
            </label>
            <select
              id="tm-volume"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#C4061C]"
            >
              <option>5–10 crates / month</option>
              <option>10–25 crates / month</option>
              <option>25+ crates / month</option>
              <option>One-time event order</option>
            </select>
          </div>
          {error && <p className="text-xs text-[#C4061C] font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors"
          >
            Request Wholesale Quote
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    if (message.trim().length < 5) {
      setError('Please share a quick message.');
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <ModalShell title="Get in touch" onClose={onClose}>
      {sent ? (
        <div className="flex flex-col items-start gap-3 py-4">
          <CheckCircle2 className="w-8 h-8 text-[#0E7F3A]" />
          <h3 className="font-display font-bold text-xl">Message sent</h3>
          <p className="text-sm text-[#2C0C18]/75">
            Thank you, {name}. Our customer care team will reply to {email} within one business day.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-2 px-6 py-2.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="ct-name" className="block text-xs font-semibold mb-1.5">
              Name
            </label>
            <input
              id="ct-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
            />
          </div>
          <div>
            <label htmlFor="ct-email" className="block text-xs font-semibold mb-1.5">
              Email
            </label>
            <input
              id="ct-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
            />
          </div>
          <div>
            <label htmlFor="ct-message" className="block text-xs font-semibold mb-1.5">
              Message
            </label>
            <textarea
              id="ct-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
              className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
            />
          </div>
          {error && <p className="text-xs text-[#C4061C] font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors"
          >
            Send Message
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function AccountModal({
  orders,
  onClose,
}: {
  orders: OrderRecord[];
  onClose: () => void;
}) {
  return (
    <ModalShell title="Order History" onClose={onClose}>
      {orders.length === 0 ? (
        <div className="py-8 text-center">
          <p className="font-display font-bold text-lg">No orders yet</p>
          <p className="text-sm text-[#2C0C18]/65 mt-1">
            Orders you place with Cash on Delivery are saved right here on this device.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-[#F4F2F0] rounded-sm p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2C0C18]/10">
                <span className="font-bold">Order #{order.id}</span>
                <span className="text-xs text-[#2C0C18]/60">{order.createdAt}</span>
              </div>
              <p className="text-xs text-[#2C0C18]/75">
                {order.customerName} · {order.city}
              </p>
              <div className="text-xs text-[#2C0C18]/70">
                {order.items.map((i) => `${i.quantity}× ${i.name}`).join(' · ')}
              </div>
              <div className="flex items-center justify-between pt-1 font-bold tabular-nums">
                <span className="text-xs font-medium text-[#0E7F3A]">
                  {order.isSubscription ? 'Monthly Subscription · COD' : 'Cash on Delivery'}
                </span>
                <span>{formatPkr(order.totalPkr)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
}
