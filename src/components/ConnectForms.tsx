import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Send,
  Siren,
  Trash2,
  X,
} from 'lucide-react';
import { ClinicBooking, VETERINARIANS } from '../data/clinicData';

interface ConnectFormsProps {
  activeFormTab: 'book' | 'rescue';
  onTabChange: (tab: 'book' | 'rescue') => void;
  preselectedService?: string;
  preselectedDoctor?: string;
  intakes: ClinicBooking[];
  onAddIntake: (intake: ClinicBooking) => void;
  onRemoveIntake: (id: string) => void;
}

const SERVICE_OPTIONS = [
  'General Checkup',
  'Vaccination / Rabies',
  'Surgery / Spay-Neuter',
  'Dental & Scaling',
  'Diagnostic Blood Panel',
];

const RESCUE_CONDITIONS = [
  'Severe Road Accident / Fractured Limb',
  'Deep Infection / Open Wound',
  'Abandoned Orphaned Puppies / Kittens',
  'Suspected Heatstroke / Poisoning',
  'Trapped Animal / Trench Rescue',
];

export function ConnectForms({
  activeFormTab,
  onTabChange,
  preselectedService,
  preselectedDoctor,
  intakes,
  onAddIntake,
  onRemoveIntake,
}: ConnectFormsProps) {
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState('Cat');
  const [service, setService] = useState(preselectedService || 'General Checkup');
  const [doctor, setDoctor] = useState(preselectedDoctor || 'First Available SAU Vet');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [guardianPhone, setGuardianPhone] = useState('');
  const [medicalNotes, setMedicalNotes] = useState('');

  // Rescue form state
  const [wardLocation, setWardLocation] = useState('');
  const [rescueCondition, setRescueCondition] = useState(RESCUE_CONDITIONS[0]);
  const [reporterName, setReporterName] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>('');

  const [formError, setFormError] = useState<string | null>(null);
  const [lastCreatedTicket, setLastCreatedTicket] = useState<ClinicBooking | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDoctor) {
      setDoctor(preselectedDoctor);
    }
  }, [preselectedDoctor]);

  const validatePhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!petName.trim()) {
      setFormError('Please enter your pet’s name and breed.');
      return;
    }
    if (!preferredDate) {
      setFormError('Please select a preferred clinic date.');
      return;
    }
    if (!validatePhone(guardianPhone)) {
      setFormError('Enter a valid Bangladesh contact number (e.g. +880 1711-000000).');
      return;
    }

    const ticket: ClinicBooking = {
      id: `PAW-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'book',
      createdAt: 'Just now',
      status: 'Confirmed',
      petNameOrArea: petName.trim(),
      petTypeOrCondition: petType,
      serviceOrReporter: service,
      dateOrPhone: preferredDate,
      phone: guardianPhone.trim(),
      preferredDoctor: doctor,
      notes: medicalNotes.trim() || undefined,
    };

    onAddIntake(ticket);
    setLastCreatedTicket(ticket);
    setPetName('');
    setMedicalNotes('');
  };

  const handleRescueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!wardLocation.trim()) {
      setFormError('Please provide the Dhaka street address or nearby landmark.');
      return;
    }
    if (!validatePhone(reporterPhone)) {
      setFormError('Enter a valid contact phone number so our rescue van can reach you.');
      return;
    }

    const ticket: ClinicBooking = {
      id: `RSC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'rescue',
      createdAt: 'Just now',
      status: 'Dispatch Alerted',
      petNameOrArea: wardLocation.trim(),
      petTypeOrCondition: rescueCondition,
      serviceOrReporter: reporterName.trim() || 'Community Reporter',
      dateOrPhone: reporterPhone.trim(),
      phone: reporterPhone.trim(),
      photoPreviewName: photoName || undefined,
    };

    onAddIntake(ticket);
    setLastCreatedTicket(ticket);
    setWardLocation('');
    setReporterName('');
    setPhotoPreviewUrl(null);
    setPhotoName('');
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Dual-Tab Interactive Form */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        {/* Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="Intake Mode"
          className="p-1.5 rounded-full bg-[#ebeef3] flex items-center gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFormTab === 'book'}
            onClick={() => {
              onTabChange('book');
              setFormError(null);
              setLastCreatedTicket(null);
            }}
            className={`flex-1 py-2.5 px-4 rounded-full text-sm font-bold transition-all duration-150 flex items-center justify-center gap-2 whitespace-nowrap ${
              activeFormTab === 'book'
                ? 'bg-[#012d1d] text-white shadow-sm'
                : 'text-[#414844] hover:text-[#012d1d]'
            }`}
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Visit</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFormTab === 'rescue'}
            onClick={() => {
              onTabChange('rescue');
              setFormError(null);
              setLastCreatedTicket(null);
            }}
            className={`flex-1 py-2.5 px-4 rounded-full text-sm font-bold transition-all duration-150 flex items-center justify-center gap-2 whitespace-nowrap ${
              activeFormTab === 'rescue'
                ? 'bg-[#741b04] text-white shadow-sm'
                : 'text-[#414844] hover:text-[#741b04]'
            }`}
          >
            <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Report Rescue</span>
          </button>
        </div>

        {/* Form Error Banner */}
        {formError && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-[#ffdad6] text-[#93000a] flex items-center gap-2.5 text-sm font-medium"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        {/* Confirmation Banner */}
        {lastCreatedTicket && (
          <div
            role="status"
            className="p-4 rounded-2xl bg-[#92f7c3] text-[#002113] flex items-start justify-between gap-3 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#006c48] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold">
                  {lastCreatedTicket.type === 'book'
                    ? 'Clinic Appointment Confirmed'
                    : 'Rescue Dispatcher Alerted'}
                  {' · '}
                  <span className="tabular-nums">{lastCreatedTicket.id}</span>
                </p>
                <p className="text-xs text-[#005235] mt-0.5">
                  {lastCreatedTicket.type === 'book'
                    ? `Booked ${lastCreatedTicket.serviceOrReporter} for ${lastCreatedTicket.petNameOrArea} on ${lastCreatedTicket.dateOrPhone}. Reception will confirm via SMS.`
                    : `Paramedic unit notified for ${lastCreatedTicket.petNameOrArea}. Keep phone ${lastCreatedTicket.phone} reachable.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLastCreatedTicket(null)}
              aria-label="Dismiss confirmation"
              className="p-1 rounded-full hover:bg-black/5 text-[#002113]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Form A: Book Clinic Visit */}
        {activeFormTab === 'book' ? (
          <div
            id="booking-form"
            className="p-5 md:p-6 rounded-3xl bg-white border border-[#c1c8c2]/50 shadow-sm flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#ebeef3] pb-3.5">
              <h3 className="font-display text-lg font-bold text-[#012d1d]">
                Clinic Appointment
              </h3>
              <span className="text-xs font-semibold text-[#006c48]">
                Dhanmondi Clinic · Open 8 AM–10 PM
              </span>
            </div>

            <form onSubmit={handleBookSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pet-name-input"
                  className="text-xs font-semibold text-[#414844]"
                >
                  Pet Name & Breed
                </label>
                <input
                  id="pet-name-input"
                  type="text"
                  required
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="e.g. Bagha, Deshi Stray / Persian Cat"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] placeholder:text-[#717973] text-sm border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pet-type-select"
                    className="text-xs font-semibold text-[#414844]"
                  >
                    Pet Type
                  </label>
                  <select
                    id="pet-type-select"
                    value={petType}
                    onChange={(e) => setPetType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] text-sm border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                  >
                    <option>Cat</option>
                    <option>Dog</option>
                    <option>Bird / Rabbit</option>
                    <option>Other Animal</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="service-select"
                    className="text-xs font-semibold text-[#414844]"
                  >
                    Service
                  </label>
                  <select
                    id="service-select"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] text-sm border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="doctor-select"
                    className="text-xs font-semibold text-[#414844]"
                  >
                    Preferred Vet
                  </label>
                  <select
                    id="doctor-select"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] text-sm border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                  >
                    <option>First Available SAU Vet</option>
                    {VETERINARIANS.map((vet) => (
                      <option key={vet.id} value={vet.name}>
                        {vet.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="preferred-date-input"
                    className="text-xs font-semibold text-[#414844]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="preferred-date-input"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] text-sm tabular-nums border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="guardian-phone-input"
                    className="text-xs font-semibold text-[#414844]"
                  >
                    Guardian Phone
                  </label>
                  <input
                    id="guardian-phone-input"
                    type="tel"
                    required
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] placeholder:text-[#717973] text-sm tabular-nums border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="medical-notes-input"
                  className="text-xs font-semibold text-[#414844]"
                >
                  Medical Notes or Symptoms
                </label>
                <textarea
                  id="medical-notes-input"
                  rows={2}
                  value={medicalNotes}
                  onChange={(e) => setMedicalNotes(e.target.value)}
                  placeholder="Describe symptoms, behavior changes, or past medical records..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f1f4f9] text-[#181c20] placeholder:text-[#717973] text-sm resize-none border border-transparent focus:border-[#006c48] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full bg-[#012d1d] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#1b4332] active:scale-[0.99] transition-all shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Confirm Clinic Booking</span>
              </button>
            </form>
          </div>
        ) : (
          /* Form B: Report Emergency Rescue */
          <div
            id="rescue-form"
            className="p-5 md:p-6 rounded-3xl bg-[#ffdad2]/45 border border-[#741b04]/20 shadow-sm flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#741b04]/15 pb-3.5">
              <h3 className="font-display text-lg font-bold text-[#500c00]">
                Emergency Rescue Dispatch
              </h3>
              <span className="text-xs font-bold text-[#741b04]">
                24/7 Live Triage
              </span>
            </div>

            <form onSubmit={handleRescueSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rescue-area-input"
                  className="text-xs font-bold text-[#500c00]"
                >
                  Dhaka Area / Ward & Nearest Landmark
                </label>
                <input
                  id="rescue-area-input"
                  type="text"
                  required
                  value={wardLocation}
                  onChange={(e) => setWardLocation(e.target.value)}
                  placeholder="e.g. Mirpur 10, Road 4, Near Dhaka Bank"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white text-[#181c20] placeholder:text-[#717973] text-sm border border-[#c1c8c2]/60 focus:border-[#741b04] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rescue-condition-select"
                    className="text-xs font-bold text-[#500c00]"
                  >
                    Animal Condition & Urgent Need
                  </label>
                  <select
                    id="rescue-condition-select"
                    value={rescueCondition}
                    onChange={(e) => setRescueCondition(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white text-[#181c20] text-sm border border-[#c1c8c2]/60 focus:border-[#741b04] focus:outline-none transition-colors"
                  >
                    {RESCUE_CONDITIONS.map((cond) => (
                      <option key={cond} value={cond}>
                        {cond}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="reporter-phone-input"
                    className="text-xs font-bold text-[#500c00]"
                  >
                    Your Contact Number (Reporter)
                  </label>
                  <input
                    id="reporter-phone-input"
                    type="tel"
                    required
                    value={reporterPhone}
                    onChange={(e) => setReporterPhone(e.target.value)}
                    placeholder="+880 18XX-XXXXXX"
                    className="w-full px-4 py-2.5 rounded-2xl bg-white text-[#181c20] placeholder:text-[#717973] text-sm tabular-nums border border-[#c1c8c2]/60 focus:border-[#741b04] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="reporter-name-input"
                  className="text-xs font-bold text-[#500c00]"
                >
                  Reporter Name (Optional)
                </label>
                <input
                  id="reporter-name-input"
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Your name for field paramedic coordination"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white text-[#181c20] placeholder:text-[#717973] text-sm border border-[#c1c8c2]/60 focus:border-[#741b04] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-[#500c00]">
                  Visual Proof or Condition Photo
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-4 rounded-2xl bg-white border border-dashed border-[#83260e]/40 hover:border-[#741b04] text-center flex flex-col items-center justify-center transition-colors"
                >
                  {photoPreviewUrl ? (
                    <div className="flex items-center gap-3 w-full justify-center">
                      <img
                        src={photoPreviewUrl}
                        alt="Attached rescued animal preview"
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="text-left min-w-0">
                        <p className="text-xs font-bold text-[#500c00] truncate max-w-[200px]">
                          {photoName}
                        </p>
                        <p className="text-[11px] text-[#717973]">
                          Tap to change attached photo
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Camera className="w-6 h-6 text-[#741b04] mb-1" aria-hidden="true" />
                      <span className="text-xs font-bold text-[#500c00]">
                        Tap to Attach Pet Photo
                      </span>
                      <span className="text-[11px] text-[#717973] mt-0.5">
                        Accelerates rescue vehicle triage & equipment prep
                      </span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full bg-[#741b04] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#500c00] active:scale-[0.99] transition-all shadow-sm"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Transmit Urgent Rescue Request</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Right Column: Live Clinic & Rescue Intake Tickets */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="p-5 md:p-6 rounded-3xl bg-[#f1f4f9] border border-[#c1c8c2]/45 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#012d1d]">
                Recent Clinic & Rescue Log
              </h3>
              <p className="text-xs text-[#414844] mt-0.5">
                Your submitted clinic visits and emergency dispatch tickets
              </p>
            </div>
            <span className="text-xs font-bold text-[#006c48] tabular-nums">
              {intakes.length} {intakes.length === 1 ? 'Active' : 'Active'}
            </span>
          </div>

          {intakes.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white text-center text-sm text-[#717973]">
              No active appointments or rescue dispatches logged yet.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {intakes.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white border border-[#c1c8c2]/40 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#414844]">
                        <span className="font-bold text-[#012d1d] tabular-nums">
                          {item.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            item.type === 'rescue'
                              ? 'font-semibold text-[#741b04]'
                              : 'font-semibold text-[#006c48]'
                          }
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="font-display text-sm font-bold text-[#181c20] mt-1 truncate">
                        {item.petNameOrArea}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveIntake(item.id)}
                      aria-label={`Cancel ticket ${item.id}`}
                      className="p-1.5 rounded-lg text-[#717973] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/50 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#414844]">
                    <span>{item.serviceOrReporter}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.petTypeOrCondition}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3 text-[#717973]" aria-hidden="true" />
                      {item.dateOrPhone}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
