import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, NavTab } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-[#f1f4f9] border-t border-[#c1c8c2]/50 pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <ClinicLogo className="h-8 w-8" />
              <span className="font-display text-lg font-bold text-[#012d1d]">
                {CLINIC_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[#414844] leading-relaxed max-w-md">
              Compassionate veterinary care, critical surgeries, and community street rescue across Dhaka, Bangladesh.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
            <div className="flex items-start gap-2.5 text-[#181c20]">
              <MapPin className="w-4 h-4 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-[#181c20]">
              <Clock className="w-4 h-4 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium tabular-nums">{CLINIC_INFO.clinicHours}</p>
                <p className="text-[#ba1a1a] font-semibold tabular-nums mt-0.5">
                  Emergency Rescue: 24/7 Service
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[#181c20]">
              <Phone className="w-4 h-4 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium tabular-nums">
                  Dispatch: {CLINIC_INFO.rescuePhoneDisplay} (7297)
                </p>
                <p className="text-[#414844] tabular-nums mt-0.5">
                  Support: {CLINIC_INFO.supportPhone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#e0e3e8]/65 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#006c48] shrink-0" aria-hidden="true" />
          <p className="text-xs font-medium text-[#414844] leading-relaxed">
            {CLINIC_INFO.sauAffiliation}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#c1c8c2]/40 text-xs text-[#717973]">
          <p>© 2026 Pawsitive Care BD. Dhanmondi, Dhaka.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[#012d1d] transition-colors whitespace-nowrap"
            >
              About & Impact
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-[#012d1d] transition-colors whitespace-nowrap"
            >
              Fee Schedule
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rescue')}
              className="hover:text-[#012d1d] transition-colors whitespace-nowrap"
            >
              Dhaka Stray Care
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#012d1d] transition-colors whitespace-nowrap"
            >
              Contact Clinic
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
