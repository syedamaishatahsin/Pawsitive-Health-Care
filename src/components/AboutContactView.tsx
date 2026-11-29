import { Clock, ExternalLink, HeartHandshake, MapPin, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, WHY_TRUST_US } from '../data/clinicData';
import { DhanmondiMapCard } from './DhanmondiMapCard';

interface AboutContactViewProps {
  mode: 'about' | 'contact';
  onBookAppointment: () => void;
}

export function AboutContactView({ mode, onBookAppointment }: AboutContactViewProps) {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#006c48]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {mode === 'about' ? 'Our Mission & SAU Partnership' : 'Dhanmondi Veterinary Hospital'}
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#012d1d] mt-1">
            {mode === 'about'
              ? 'Built on Empathy & Medical Mastery'
              : 'Visit or Contact Pawsitive Clinic'}
          </h1>
          <p className="text-sm md:text-base text-[#414844] mt-2 max-w-2xl">
            {CLINIC_INFO.address}
          </p>
        </div>

        <button
          type="button"
          onClick={onBookAppointment}
          className="self-start px-6 py-3 rounded-full bg-[#012d1d] text-white text-sm font-semibold hover:bg-[#1b4332] transition-colors whitespace-nowrap"
        >
          Schedule Clinic Visit
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <DhanmondiMapCard />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-[#92f7c3] text-[#002113] flex items-center justify-center">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-base font-bold text-[#012d1d]">
                Operating Hours
              </h2>
              <p className="text-sm text-[#181c20] tabular-nums">{CLINIC_INFO.clinicHours}</p>
              <p className="text-xs font-bold text-[#ba1a1a] tabular-nums">
                {CLINIC_INFO.rescueHours}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-[#92f7c3] text-[#002113] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-base font-bold text-[#012d1d]">
                Helpline & WhatsApp
              </h2>
              <p className="text-sm text-[#181c20] tabular-nums">{CLINIC_INFO.supportPhone}</p>
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#006c48] hover:text-[#012d1d]"
              >
                <span>Open WhatsApp Dispatch</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <a
            href={`tel:${CLINIC_INFO.rescuePhoneFull.replace(/\s+/g, '')}`}
            className="p-4 rounded-2xl bg-[#741b04] text-white flex items-center justify-between gap-4 hover:bg-[#500c00] transition-colors"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#ffdad2]">
                  24/7 Emergency Rescue Hotline
                </p>
                <p className="font-display text-lg font-bold tabular-nums">
                  {CLINIC_INFO.rescuePhoneFull}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-[#500c00]">
              Call Now
            </span>
          </a>
        </div>
      </div>

      {/* Non-Profit Impact & Trust Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-3xl bg-[#1b4332] text-white flex flex-col justify-between gap-4">
          <div className="flex items-center gap-2 text-[#92f7c3]">
            <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Non-Profit Commitment
            </span>
          </div>
          <p className="text-base leading-relaxed text-white/95">
            {CLINIC_INFO.nonProfitPledge}
          </p>
          <div className="flex items-center gap-2 pt-3 border-t border-white/15 text-xs text-[#c1ecd4]">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{CLINIC_INFO.sauAffiliation}</span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {WHY_TRUST_US.map((pillar) => (
            <div
              key={pillar.id}
              className="p-5 rounded-3xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col gap-2"
            >
              <h3 className="font-display text-base font-bold text-[#012d1d]">
                {pillar.title}
              </h3>
              <p className="text-xs text-[#414844] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
