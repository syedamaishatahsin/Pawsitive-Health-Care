import { Menu, PhoneCall } from 'lucide-react';
import { CLINIC_INFO, NavTab } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  onBookAppointment: () => void;
  onOpenDrawer: () => void;
}

const DESKTOP_LINKS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'rescue', label: 'Pet Rescue' },
  { id: 'vets', label: 'Vets' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  activeTab,
  onNavigate,
  onBookAppointment,
  onOpenDrawer,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full pt-safe bg-[#f7f9ff]/92 backdrop-blur-xl border-b border-[#c1c8c2]/40">
      <div className="max-w-7xl mx-auto h-14 md:h-16 px-4 md:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48] rounded-lg py-1"
        >
          <ClinicLogo className="h-8 w-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#012d1d]">
            Pawsitive Clinic
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48] rounded-md ${
                  isActive
                    ? 'text-[#006c48]'
                    : 'text-[#414844] hover:text-[#012d1d]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-[#006c48] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Desktop CTA / Mobile Emergency + Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookAppointment}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#012d1d] text-white text-sm font-semibold hover:bg-[#1b4332] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48] focus-visible:ring-offset-2"
          >
            Book Appointment
          </button>

          <a
            href={`tel:${CLINIC_INFO.rescuePhoneFull.replace(/\s+/g, '')}`}
            aria-label="Emergency Rescue Call"
            className="md:hidden w-11 h-11 rounded-full bg-[#ffdad6] text-[#93000a] flex items-center justify-center active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ba1a1a]"
          >
            <PhoneCall className="w-5 h-5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open Navigation Menu"
            className="md:hidden w-11 h-11 rounded-full bg-[#f1f4f9] text-[#012d1d] flex items-center justify-center active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48]"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
