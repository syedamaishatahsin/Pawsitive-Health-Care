import { useState } from 'react';
import { Ambulance, CheckCircle2, HeartHandshake, MapPin, PhoneCall } from 'lucide-react';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  ClinicBooking,
  DHAKA_DISPATCH_ZONES,
  RESCUE_SPONSOR_TIERS,
  RESCUE_STEPS,
} from '../data/clinicData';
import { ConnectForms } from './ConnectForms';
import { SafeImage } from './SafeImage';

interface RescueViewProps {
  intakes: ClinicBooking[];
  onAddIntake: (intake: ClinicBooking) => void;
  onRemoveIntake: (id: string) => void;
}

export function RescueView({
  intakes,
  onAddIntake,
  onRemoveIntake,
}: RescueViewProps) {
  const [selectedZoneId, setSelectedZoneId] = useState(DHAKA_DISPATCH_ZONES[0].id);
  const [selectedSponsorId, setSelectedSponsorId] = useState(RESCUE_SPONSOR_TIERS[1].id);
  const [pledged, setPledged] = useState(false);

  const selectedZone =
    DHAKA_DISPATCH_ZONES.find((z) => z.id === selectedZoneId) || DHAKA_DISPATCH_ZONES[0];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 flex flex-col gap-10">
      {/* Top Rescue Split */}
      <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-[#ffdad2] via-[#f1f4f9] to-[#92f7c3]/70 border border-[#c1c8c2]/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#741b04] text-white text-xs font-bold">
                <Ambulance className="w-3.5 h-3.5" aria-hidden="true" />
                <span>24/7 Dhaka Mobile Rescue Network</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#012d1d] mt-3">
                Rapid Emergency Triage Across Dhaka
              </h1>
              <p className="text-sm md:text-base text-[#414844] mt-2 leading-relaxed">
                Dedicated ambulance teams equipped with oxygen support, splinting kits, and humane capture equipment for injured stray and domestic animals.
              </p>
            </div>

            <div className="flex flex-col gap-3 bg-white/85 p-4 rounded-2xl">
              {RESCUE_STEPS.map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#012d1d] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {s.step}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#012d1d]">{s.title}</p>
                    <p className="text-xs text-[#414844]">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`tel:${CLINIC_INFO.rescuePhoneFull.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto self-start py-3.5 px-6 rounded-full bg-[#741b04] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#500c00] transition-colors tabular-nums"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Emergency Hotline: {CLINIC_INFO.rescuePhoneFull}</span>
            </a>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden shadow-sm min-h-[280px]">
              <SafeImage
                src={CLINIC_IMAGES.rescueWorker}
                alt="Bangladeshi animal rescue volunteer cradling a wrapped injured kitten in Dhaka"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Dhaka Animal Rescue Unit"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dhaka Ward Coverage & Stray Support */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#741b04]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#012d1d]">
              Dhaka Dispatch Zone Coverage
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {DHAKA_DISPATCH_ZONES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedZoneId(zone.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedZoneId === zone.id
                    ? 'bg-[#012d1d] text-white'
                    : 'bg-[#f1f4f9] text-[#414844] hover:text-[#012d1d]'
                }`}
              >
                {zone.name}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[#f1f4f9] grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-[#414844]">Estimated Van ETA</p>
              <p className="font-display text-xl font-bold text-[#741b04] tabular-nums mt-0.5">
                {selectedZone.etaMinutes}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#414844]">Active Triage Units</p>
              <p className="font-display text-xl font-bold text-[#012d1d] tabular-nums mt-0.5">
                {selectedZone.activeUnits} {selectedZone.activeUnits === 1 ? 'Van' : 'Vans'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#414844]">Key Landmarks Covered</p>
              <p className="text-xs font-semibold text-[#181c20] mt-1">
                {selectedZone.landmarks}
              </p>
            </div>
          </div>
        </div>

        {/* Support Stray Rescue Tiers */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-[#ffdad2]/40 border border-[#741b04]/20 flex flex-col justify-between gap-4">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-[#741b04]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#500c00]">
              Sponsor Street Animal Care
            </h2>
          </div>

          <div className="flex flex-col gap-2.5">
            {RESCUE_SPONSOR_TIERS.map((tier) => {
              const active = selectedSponsorId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    setSelectedSponsorId(tier.id);
                    setPledged(false);
                  }}
                  className={`p-3.5 rounded-2xl text-left border transition-colors ${
                    active
                      ? 'bg-[#741b04] text-white border-[#741b04]'
                      : 'bg-white text-[#181c20] border-[#c1c8c2]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{tier.title}</span>
                    <span className="text-sm font-extrabold tabular-nums">
                      ৳{tier.amountBdt.toLocaleString()}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 ${active ? 'text-white/90' : 'text-[#414844]'}`}>
                    {tier.impact}
                  </p>
                </button>
              );
            })}
          </div>

          {pledged ? (
            <div className="p-3 rounded-xl bg-[#92f7c3] text-[#002113] text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pledge logged! Message +880 1711-729700 on WhatsApp for bKash/Nagad receipt.</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPledged(true)}
              className="w-full py-3 rounded-full bg-[#741b04] text-white text-sm font-bold hover:bg-[#500c00] transition-colors"
            >
              Pledge Stray Medical Sponsorship
            </button>
          )}
        </div>
      </div>

      {/* Live Rescue Report Form */}
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-bold text-[#012d1d]">
          Submit an Emergency Rescue Ticket
        </h2>
        <ConnectForms
          activeFormTab="rescue"
          onTabChange={() => {}}
          intakes={intakes}
          onAddIntake={onAddIntake}
          onRemoveIntake={onRemoveIntake}
        />
      </div>
    </div>
  );
}
