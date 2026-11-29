import { Home, Stethoscope, HeartHandshake, PawPrint, Phone } from 'lucide-react';
import { NavTab } from '../data/clinicData';

interface BottomTabBarProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const TAB_ITEMS: { id: NavTab; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services', Icon: HeartHandshake },
  { id: 'rescue', label: 'Rescue', Icon: PawPrint },
  { id: 'vets', label: 'Vets', Icon: Stethoscope },
  { id: 'contact', label: 'Contact', Icon: Phone },
];

export function BottomTabBar({ activeTab, onNavigate }: BottomTabBarProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-[#f7f9ff]/95 backdrop-blur-xl border-t border-[#c1c8c2]/50"
    >
      <div className="grid grid-cols-5 items-center h-14 px-1">
        {TAB_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id || (id === 'contact' && activeTab === 'about');
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48] ${
                isActive
                  ? 'text-[#006c48] font-bold'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`}
                aria-hidden="true"
              />
              <span className="text-[11px] leading-tight mt-0.5 whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
