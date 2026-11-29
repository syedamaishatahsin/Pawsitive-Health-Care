import { useState } from 'react';
import { ArrowRight, Check, HeartHandshake, Syringe, X } from 'lucide-react';
import {
  ClinicService,
  IMMUNIZATION_CALENDAR,
  RESCUE_SPONSOR_TIERS,
} from '../data/clinicData';

interface ServiceDetailModalProps {
  service: ClinicService | null;
  onClose: () => void;
  onBookService: (bookingServiceValue: string) => void;
  onOpenRescueForm: () => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
  onOpenRescueForm,
}: ServiceDetailModalProps) {
  const [selectedTier, setSelectedTier] = useState<string>(RESCUE_SPONSOR_TIERS[1].id);
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#f7f9ff] text-[#181c20] shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`p-5 md:p-6 flex items-start justify-between gap-4 border-b border-[#c1c8c2]/40 ${
            service.isCommunity ? 'bg-[#ffdad2]/60' : 'bg-white'
          }`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#006c48]">
              {service.categoryLabel} · {service.startingFee}
            </p>
            <h3
              id="service-modal-title"
              className="font-display text-xl md:text-2xl font-bold text-[#012d1d] mt-1"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-full bg-[#ebeef3] text-[#181c20] flex items-center justify-center hover:bg-[#e0e3e8] transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 md:p-6 flex flex-col gap-6">
          <p className="text-sm text-[#414844] leading-relaxed">{service.summary}</p>

          {/* Protocol Highlights */}
          <div className="p-4 rounded-2xl bg-[#f1f4f9] flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#012d1d]">
              Clinical Standards
            </p>
            {service.protocolHighlights.map((highlight) => (
              <div key={highlight} className="flex items-start gap-2.5 text-sm text-[#181c20]">
                <Check className="w-4 h-4 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {/* Itemized Fee Table */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#012d1d] mb-2.5">
              Subsidized Clinical Fee Schedule (BDT)
            </h4>
            <div className="rounded-2xl bg-white border border-[#c1c8c2]/45 divide-y divide-[#ebeef3]">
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
          </div>

          {/* Immunization Calendar (shown for Vaccination service) */}
          {service.id === 'vaccination' && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Syringe className="w-4 h-4 text-[#006c48]" aria-hidden="true" />
                <h4 className="font-display text-sm font-bold text-[#012d1d]">
                  Dhaka Immunization Schedule
                </h4>
              </div>
              <div className="rounded-2xl bg-white border border-[#c1c8c2]/45 overflow-hidden">
                <div className="divide-y divide-[#ebeef3]">
                  {IMMUNIZATION_CALENDAR.map((row, idx) => (
                    <div
                      key={`${row.species}-${idx}`}
                      className="p-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#012d1d]">
                          {row.ageOrInterval} · {row.species} — {row.vaccine}
                        </p>
                        <p className="text-[#414844] mt-0.5">{row.protection}</p>
                      </div>
                      <span className="font-bold text-[#006c48] tabular-nums shrink-0">
                        {row.feeBdt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Community Stray Rescue Pledge (shown for Rescue service) */}
          {service.id === 'rescue' && (
            <div className="p-4 rounded-2xl bg-[#ffdad2]/45 border border-[#741b04]/20 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#741b04]" aria-hidden="true" />
                <h4 className="font-display text-sm font-bold text-[#500c00]">
                  Sponsor a Dhaka Street Animal Treatment
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {RESCUE_SPONSOR_TIERS.map((tier) => {
                  const active = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setSelectedTier(tier.id);
                        setPledgeSubmitted(false);
                      }}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        active
                          ? 'bg-[#741b04] text-white border-[#741b04]'
                          : 'bg-white text-[#181c20] border-[#c1c8c2]/50 hover:border-[#741b04]/50'
                      }`}
                    >
                      <p className="font-display text-base font-bold tabular-nums">
                        ৳{tier.amountBdt.toLocaleString()}
                      </p>
                      <p
                        className={`text-xs font-semibold mt-0.5 ${
                          active ? 'text-white' : 'text-[#500c00]'
                        }`}
                      >
                        {tier.title}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#83260e]">
                {RESCUE_SPONSOR_TIERS.find((t) => t.id === selectedTier)?.impact}
              </p>
              {pledgeSubmitted ? (
                <div className="p-3 rounded-xl bg-[#92f7c3] text-[#002113] text-xs font-bold">
                  Thank you! Our Dhanmondi rescue coordinator will reach out via WhatsApp (+880 1711-729700) with your stray care case receipt.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPledgeSubmitted(true)}
                  className="self-start px-4 py-2 rounded-full bg-[#741b04] text-white text-xs font-bold hover:bg-[#500c00] transition-colors"
                >
                  Confirm Sponsor Pledge
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="p-5 md:p-6 border-t border-[#c1c8c2]/40 bg-white flex flex-col sm:flex-row items-center justify-end gap-3">
          {service.isCommunity ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenRescueForm();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#741b04] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#500c00] transition-colors"
            >
              <span>Request Emergency Rescue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service.bookingServiceValue);
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#012d1d] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#1b4332] transition-colors"
            >
              <span>Book This Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
