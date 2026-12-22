const ITEMS = [
  'Classic Cola Next',
  'Fizup Lemon-Lime',
  'Fizup Zero Sugar',
  'Rango Next Orange',
  'Served Ice-Cold',
  'Free Delivery Over Rs. 2,500',
  'Subscribe & Save 15%',
];

export function FizzMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Brand highlights"
      className="w-full bg-[#2C0C18] text-[#FFF3E8] py-4 overflow-hidden select-none border-y border-[#FFF3E8]/10"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span className="font-display font-bold text-lg md:text-xl tracking-tight px-6 md:px-8 whitespace-nowrap">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#C4061C] shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
