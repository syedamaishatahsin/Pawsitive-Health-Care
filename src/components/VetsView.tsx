import { Calendar, Clock, ShieldCheck, Stethoscope } from 'lucide-react';
import { CLINIC_INFO, VETERINARIANS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface VetsViewProps {
  onBookWithDoctor: (doctorName: string) => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function VetsView({ onBookWithDoctor }: VetsViewProps) {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-2 text-[#006c48]">
          <Stethoscope className="w-4 h-4" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider">
            SAU Faculty & Visiting Fellows
          </span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#012d1d] mt-1">
          Meet Our Veterinarians
        </h1>
        <p className="text-sm md:text-base text-[#414844] mt-2 max-w-2xl">
          {CLINIC_INFO.sauAffiliation}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {VETERINARIANS.map((vet) => (
          <div
            key={vet.id}
            className="p-6 rounded-3xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <SafeImage
                  src={vet.image}
                  alt={vet.alt}
                  className="w-24 h-24 rounded-full object-cover object-top shrink-0 border-2 border-[#92f7c3]"
                  fallbackTitle={vet.name}
                />
                <div>
                  <span className="text-xs font-bold text-[#006c48]">
                    {vet.badgeText} · {vet.license}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#012d1d] mt-0.5">
                    {vet.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#006c48]">{vet.credentials}</p>
                  <p className="text-xs text-[#414844] mt-0.5">{vet.experience}</p>
                </div>
              </div>

              <p className="text-sm text-[#414844] leading-relaxed">{vet.bio}</p>

              {/* Weekly Schedule Grid */}
              <div className="p-4 rounded-2xl bg-[#f1f4f9] flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#012d1d]">Weekly Clinic Schedule</span>
                  <span className="font-semibold text-[#006c48]">{vet.schedule}</span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {WEEK_DAYS.map((day) => {
                    const active = vet.availableDays.includes(day);
                    return (
                      <div
                        key={day}
                        className={`py-2 rounded-lg text-center text-xs font-bold ${
                          active
                            ? 'bg-[#92f7c3] text-[#002113]'
                            : 'bg-[#e5e8ee] text-[#717973]'
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Clock className="w-3.5 h-3.5 text-[#414844]" aria-hidden="true" />
                  <span className="text-xs text-[#414844] tabular-nums">
                    Slots: {vet.timeSlots.join(' · ')}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookWithDoctor(vet.name)}
              className="w-full py-3.5 px-6 rounded-full bg-[#012d1d] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1b4332] transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Consultation with {vet.name}</span>
            </button>
          </div>
        ))}
      </div>

      {/* SAU Academic Rigor Banner */}
      <div className="p-6 rounded-3xl bg-[#012d1d] text-white flex flex-col md:flex-row md:items-center gap-5">
        <div className="w-12 h-12 rounded-full bg-[#1b4332] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6 text-[#92f7c3]" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">
            SAU Academic Rigor & Humane Protocols
          </h3>
          <p className="text-sm text-[#c1ecd4] mt-1 leading-relaxed">
            Every surgical procedure, immunization, and critical care intervention follows peer-reviewed clinical guidelines aligned with Sher-e-Bangla Agricultural University (SAU) veterinary standards.
          </p>
        </div>
      </div>
    </div>
  );
}
