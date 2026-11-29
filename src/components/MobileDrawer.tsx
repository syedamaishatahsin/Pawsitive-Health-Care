import { Calendar, ChevronRight, X } from 'lucide-react';
import { NavTab } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface MobileDrawerProps {
  isOpen: boolean;
  activeTab: NavTab;
  onClose: () => void;
  onNavigate: (tab: NavTab) => void;
  onBookAppointment: () => void;
}

const DRAWER_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'rescue', label: 'Pet Rescue' },
  { id: 'vets', label: 'Vets' },
  { id: 'contact', label: 'Contact' },
];

export function MobileDrawer({
  isOpen,
  activeTab,
  onClose,
  onNavigate,
  onBookAppointment,
}: MobileDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden flex flex-col bg-[#f7f9ff]/98 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="pt-safe border-b border-[#c1c8c2]/40">
        <div className="h-14 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClinicLogo className="h-8 w-8" />
            <span className="font-display text-lg font-bold text-[#012d1d]">
              Pawsitive Care
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Menu"
            className="w-11 h-11 rounded-full bg-[#ebeef3] text-[#181c20] flex items-center justify-center active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-1.5">
        {DRAWER_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
              className={`w-full flex items-center justify-between p-4 rounded-2xl text-left font-display text-lg font-semibold transition-colors ${
                isActive
                  ? 'bg-[#92f7c3]/50 text-[#012d1d]'
                  : 'text-[#012d1d] hover:bg-[#ebeef3]'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-5 h-5 text-[#717973]" aria-hidden="true" />
            </button>
          );
        })}

        <div className="mt-6 pt-4 border-t border-[#c1c8c2]/50">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookAppointment();
            }}
            className="w-full py-3.5 px-6 rounded-full bg-[#012d1d] text-white font-semibold text-base flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <Calendar className="w-5 h-5" aria-hidden="true" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>
    </div>
  );
}
