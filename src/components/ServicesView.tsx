import { useState } from 'react';
import { ArrowRight, Check, Stethoscope, Syringe } from 'lucide-react';
import {
  CLINIC_SERVICES,
  ClinicService,
  IMMUNIZATION_CALENDAR,
} from '../data/clinicData';

interface ServicesViewProps {
  onBookService: (bookingServiceValue: string) => void;
  onRequestRescue: () => void;
}

const CATEGORIES: { id: 'all' | ClinicService['id']; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'treatment', label: 'Clinical Medicine' },
  { id: 'vaccination', label: 'Immunization' },
  { id: 'wellness', label: 'Wellness & Labs' },
  { id: 'rescue', label: 'Stray Rescue' },
];

export function ServicesView({
  onBookService,
  onRequestRescue,
}: ServicesViewProps) {
  const [filter, setFilter] = useState<'all' | ClinicService['id']>('all');

  const visibleServices =
    filter === 'all'
      ? CLINIC_SERVICES
      : CLINIC_SERVICES.filter((s) => s.id === filter);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#006c48]">
            <Stethoscope className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Transparent BDT Fee Schedule
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#012d1d] mt-1">
            Veterinary Services & Pricing
          </h1>
          <p className="text-sm md:text-base text-[#414844] mt-2 max-w-2xl">
            Every clinical visit directly funds 30% into Dhaka’s community stray medical relief fund.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ebeef3] rounded-xl self-start">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === cat.id
                  ? 'bg-white text-[#012d1d] shadow-xs'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Service Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleServices.map((service) => (
          <div
            key={service.id}
            className={`p-6 rounded-3xl border flex flex-col justify-between gap-5 ${
              service.isCommunity
                ? 'bg-[#ffdad2]/45 border-[#741b04]/20'
                : 'bg-white border-[#c1c8c2]/45 shadow-xs'
            }`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#006c48]">
                    {service.categoryLabel}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#012d1d] mt-0.5">
                    {service.title}
                  </h2>
                </div>
                <span className="text-sm font-bold text-[#012d1d] tabular-nums shrink-0">
                  {service.startingFee}
                </span>
              </div>

              <p className="text-sm text-[#414844] leading-relaxed">{service.summary}</p>

              <div className="rounded-2xl bg-[#f7f9ff] border border-[#ebeef3] divide-y divide-[#ebeef3]">
                {service.procedures.map((proc) => (
                  <div
                    key={proc.name}
                    className="p-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#181c20]">{proc.name}</p>
                      <p className="text-xs text-[#414844] mt-0.5">
                        {proc.duration} · {proc.notes}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#012d1d] tabular-nums shrink-0">
                      {proc.feeBdt}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1.5">
                {service.protocolHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-[#414844]">
                    <Check className="w-4 h-4 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {service.isCommunity ? (
                <button
                  type="button"
                  onClick={onRequestRescue}
                  className="w-full py-3 px-5 rounded-full bg-[#741b04] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#500c00] transition-colors"
                >
                  <span>Request Community Rescue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onBookService(service.bookingServiceValue)}
                  className="w-full py-3 px-5 rounded-full bg-[#012d1d] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1b4332] transition-colors"
                >
                  <span>Book {service.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Immunization Calendar Table */}
      <div className="p-6 rounded-3xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Syringe className="w-5 h-5 text-[#006c48]" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-[#012d1d]">
            Dhaka Canine & Feline Immunization Calendar
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ebeef3] text-xs font-bold text-[#414844]">
                <th className="py-2.5 pr-4">Age / Interval</th>
                <th className="py-2.5 pr-4">Species</th>
                <th className="py-2.5 pr-4">Vaccine Protocol</th>
                <th className="py-2.5 pr-4">Coverage</th>
                <th className="py-2.5 text-right">Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebeef3]">
              {IMMUNIZATION_CALENDAR.map((entry, idx) => (
                <tr key={idx} className="hover:bg-[#f7f9ff]">
                  <td className="py-3 pr-4 font-semibold text-[#012d1d] tabular-nums whitespace-nowrap">
                    {entry.ageOrInterval}
                  </td>
                  <td className="py-3 pr-4 text-[#414844]">{entry.species}</td>
                  <td className="py-3 pr-4 font-medium text-[#181c20]">{entry.vaccine}</td>
                  <td className="py-3 pr-4 text-[#414844]">{entry.protection}</td>
                  <td className="py-3 text-right font-bold text-[#006c48] tabular-nums whitespace-nowrap">
                    {entry.feeBdt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
