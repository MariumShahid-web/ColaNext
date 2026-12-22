import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  isDarkSurface: boolean;
  onOpenCart: () => void;
  onOpenTeams: () => void;
  onOpenAccount: () => void;
}

export function Navbar({
  cartCount,
  isDarkSurface,
  onOpenCart,
  onOpenTeams,
  onOpenAccount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const textColor = isDarkSurface ? 'text-[#FFF3E8]' : 'text-[#2C0C18]';
  const mutedHover = isDarkSurface ? 'hover:opacity-75' : 'hover:text-[#C4061C]';
  const bgClass = scrolled
    ? isDarkSurface
      ? 'bg-[#2C0C18]/30 backdrop-blur-md'
      : 'bg-[#E8E3DE]/85 backdrop-blur-md border-b border-[#2C0C18]/10'
    : 'bg-transparent';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${bgClass} ${textColor}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium flex-1">
          <a
            href="#shop"
            className={`whitespace-nowrap shrink-0 transition-colors ${mutedHover}`}
          >
            Shop
          </a>
          <a
            href="#flavors"
            className={`whitespace-nowrap shrink-0 transition-colors ${mutedHover}`}
          >
            Flavors
          </a>
          <button
            type="button"
            onClick={onOpenTeams}
            className={`whitespace-nowrap shrink-0 transition-colors ${mutedHover}`}
          >
            For Teams
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center flex-1">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="p-2 -ml-2 rounded-lg"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Center Wordmark */}
        <a
          href="#top"
          aria-label="ColaNext Home"
          className="font-display font-black text-xl sm:text-2xl md:text-[26px] tracking-tight whitespace-nowrap shrink-0"
        >
          ColaNext
        </a>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-4 sm:gap-5 md:gap-7 text-xs sm:text-sm font-medium flex-1">
          <button
            type="button"
            onClick={onOpenAccount}
            className={`hidden md:inline-block whitespace-nowrap shrink-0 transition-colors ${mutedHover}`}
          >
            Account
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className={`whitespace-nowrap shrink-0 tabular-nums transition-colors ${mutedHover}`}
          >
            Cart ({cartCount})
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#E8E3DE] text-[#2C0C18] border-b border-[#2C0C18]/10 px-6 py-5 flex flex-col gap-4">
          <a
            href="#shop"
            onClick={() => setMobileOpen(false)}
            className="text-base font-medium py-1"
          >
            Shop
          </a>
          <a
            href="#flavors"
            onClick={() => setMobileOpen(false)}
            className="text-base font-medium py-1"
          >
            Flavors
          </a>
          <a
            href="#ingredients"
            onClick={() => setMobileOpen(false)}
            className="text-base font-medium py-1"
          >
            Ingredients
          </a>
          <a
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="text-base font-medium py-1"
          >
            FAQ
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenTeams();
            }}
            className="text-left text-base font-medium py-1"
          >
            For Teams
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAccount();
            }}
            className="text-left text-base font-medium py-1"
          >
            Account
          </button>
        </div>
      )}
    </header>
  );
}
