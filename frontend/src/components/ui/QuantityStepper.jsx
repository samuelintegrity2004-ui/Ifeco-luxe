import { Minus, Plus } from 'lucide-react';

const QuantityStepper = ({ quantity, onChange, min = 1, max = 20 }) => (
  <div className="inline-flex items-center border border-ink/15">
    <button
      type="button"
      aria-label="Decrease quantity"
      className="h-10 w-10 flex items-center justify-center text-ink/60 hover:text-ink disabled:opacity-30"
      onClick={() => onChange(Math.max(min, quantity - 1))}
      disabled={quantity <= min}
    >
      <Minus size={14} />
    </button>
    <span className="w-10 text-center text-sm tabular-nums">{quantity}</span>
    <button
      type="button"
      aria-label="Increase quantity"
      className="h-10 w-10 flex items-center justify-center text-ink/60 hover:text-ink disabled:opacity-30"
      onClick={() => onChange(Math.min(max, quantity + 1))}
      disabled={quantity >= max}
    >
      <Plus size={14} />
    </button>
  </div>
);

export default QuantityStepper;
