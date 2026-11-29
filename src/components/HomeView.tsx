import {
  Activity,
  Ambulance,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Heart,
  HeartHandshake,
  MapPin,
  MessageCircle,
  PawPrint,
  PhoneCall,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
  Syringe,
  Truck,
  Wallet,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  CLINIC_SERVICES,
  ClinicBooking,
  ClinicService,
  RESCUE_STEPS,
  VETERINARIANS,
  WHY_TRUST_US,
} from '../data/clinicData';
import { ConnectForms } from './ConnectForms';
import { DhanmondiMapCard } from './DhanmondiMapCard';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  activeFormTab: 'book' | 'rescue';
  onFormTabChange: (tab: 'book' | 'rescue') => void;
  preselectedService?: string;
  preselectedDoctor?: string;
  intakes: ClinicBooking[];
  onAddIntake: (intake: ClinicBooking) => void;
  onRemoveIntake: (id: string) => void;
  onSelectService: (service: ClinicService) => void;
  onScrollToConnect: (tab: 'book' | 'rescue', doctorName?: string) => void;
}

function getServiceIcon(id: ClinicService['id']) {
  switch (id) {
    case 'treatment':
      return Stethoscope;
    case 'vaccination':
      return Syringe;
    case 'wellness':
      return Activity;
    case 'rescue':
      return Heart;
  }
}

export function HomeView({
  activeFormTab,
  onFormTabChange,
  preselectedService,
  preselectedDoctor,
  intakes,
  onAddIntake,
  onRemoveIntake,
  onSelectService,
  onScrollToConnect,
}: HomeViewProps) {
  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-6 md:pt-10 pb-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Hero Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-xs md:text-sm font-bold text-[#006c48] tracking-wide">
                Dhaka’s Compassionate Pet Care & Rescue Network · Dhanmondi Road 11
              </p>

              <h1
                className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight text-[#012d1d]"
                style={{ textWrap: 'balance' }}
              >
                Every Paw Deserves a Second Chance
              </h1>

              <p className="text-base md:text-lg text-[#414844] leading-relaxed max-w-xl">
                Affordable clinical veterinary treatments and 24/7 dedicated rescue dispatch for stray and community pets in Bangladesh.
              </p>

              {/* Dual Primary Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onScrollToConnect('book')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#012d1d] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#1b4332] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToConnect('rescue')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#741b04] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#500c00] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request Animal Rescue</span>
                </button>
              </div>
            </div>

            {/* Rating & Proof Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#f1f4f9] border border-[#c1c8c2]/40">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-[#006c48]" aria-label="Rated 4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#006c48] text-[#006c48]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#012d1d] tabular-nums">4.9/5</span>
              </div>
              <span className="text-xs font-semibold text-[#414844] tabular-nums">
                1,200+ Pet Parents in Dhaka · 3,400+ Healed Pets · SAU Certified
              </span>
            </div>
          </div>

          {/* Right Hero Photography Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[260px] lg:min-h-[420px] rounded-3xl overflow-hidden shadow-sm bg-[#ebeef3]">
              <SafeImage
                src={CLINIC_IMAGES.heroDogCat}
                alt="A golden retriever dog and a striped tabby cat resting calmly side by side on a padded examination table in a warm sunlit veterinary clinic"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Pawsitive Healthcare Clinic Examination Room"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/85 via-[#012d1d]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-[#012d1d] shadow-xs tabular-nums">
                  <PawPrint className="w-4 h-4 text-[#006c48]" aria-hidden="true" />
                  <span>3,400+ Healed Pets</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-semibold text-[#012d1d] shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-[#006c48]" aria-hidden="true" />
                  <span>SAU Certified Clinic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Clinical Services Grid */}
      <section className="w-full bg-[#f1f4f9]/70 border-y border-[#c1c8c2]/35 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[#006c48]">
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Clinical Excellence
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d]">
                Comprehensive Care For Every Tail
              </h2>
              <p className="text-sm text-[#414844] max-w-2xl">
                Subsidized and ethical fees designed for local Bangladeshi guardians and community animal caretakers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLINIC_SERVICES.map((service) => {
              const Icon = getServiceIcon(service.id);
              const isCommunity = Boolean(service.isCommunity);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-150 flex flex-col justify-between gap-4 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006c48] ${
                    isCommunity
                      ? 'bg-[#ffdad2] border-[#741b04]/20 text-[#3c0700]'
                      : 'bg-white border-[#c1c8c2]/45 text-[#181c20] shadow-xs'
                  }`}
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                          isCommunity
                            ? 'bg-[#741b04] text-white'
                            : 'bg-[#92f7c3] text-[#002113]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isCommunity ? 'text-[#500c00]' : 'text-[#012d1d]'
                        }`}
                      >
                        {service.startingFee}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-display text-lg font-bold ${
                          isCommunity ? 'text-[#500c00]' : 'text-[#012d1d]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-sm mt-1.5 leading-relaxed ${
                          isCommunity ? 'text-[#83260e]' : 'text-[#414844]'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 text-xs font-bold pt-1 ${
                      isCommunity ? 'text-[#500c00]' : 'text-[#006c48]'
                    }`}
                  >
                    <span>{service.ctaLabel}</span>
                    {isCommunity ? (
                      <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Mobile Animal Rescue Dispatch */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 md:py-14">
        <div className="rounded-3xl p-5 md:p-8 bg-gradient-to-br from-[#ffdad2] via-[#f1f4f9] to-[#92f7c3]/75 border border-[#c1c8c2]/50 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Photo & Header */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#741b04] text-white text-xs font-bold">
                  <Ambulance className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dhaka Mobile Dispatch</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d] mt-1">
                  Cannot Transport an Injured Pet? We Come to You.
                </h2>
                <p className="text-sm text-[#414844] leading-relaxed">
                  Our dedicated rescue ambulance traverses congested Dhaka alleys to bring emergency veterinary triage directly on scene.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-xs h-64 md:h-72 bg-[#ebeef3]">
                <SafeImage
                  src={CLINIC_IMAGES.rescueWorker}
                  alt="A compassionate Bangladeshi animal rescue worker cradling an injured rescued kitten gently on a street in Dhaka"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Dhaka Mobile Rescue Team"
                />
              </div>
            </div>

            {/* Right 3-Step Workflow + Direct Rescue Call */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4 bg-white/90 backdrop-blur-sm p-5 md:p-6 rounded-2xl border border-white/60 flex-1 justify-center">
                {RESCUE_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-full bg-[#012d1d] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {item.step}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display text-base font-bold text-[#012d1d]">
                        {item.title}
                      </span>
                      <span className="text-sm text-[#414844] mt-0.5 leading-relaxed">
                        {item.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${CLINIC_INFO.rescuePhoneFull.replace(/\s+/g, '')}`}
                  className="w-full py-3.5 px-5 rounded-full bg-[#741b04] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#500c00] active:scale-[0.98] transition-all tabular-nums whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {CLINIC_INFO.rescuePhoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onScrollToConnect('rescue')}
                  className="w-full py-3.5 px-5 rounded-full bg-white text-[#500c00] border border-[#741b04]/30 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#ffdad2]/40 active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Pin & Photo Online</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Meet Our Veterinarians */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-6 md:py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-[#006c48]">
            <Stethoscope className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Compassionate Practitioners
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d]">
            Expert Hands, Caring Hearts
          </h2>
          <p className="text-sm text-[#414844] max-w-2xl">
            Led by distinguished veterinary medicine graduates from Sher-e-Bangla Agricultural University (SAU), Dhaka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {VETERINARIANS.map((vet) => (
            <div
              key={vet.id}
              className="p-5 md:p-6 rounded-3xl bg-white border border-[#c1c8c2]/45 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <SafeImage
                    src={vet.image}
                    alt={vet.alt}
                    className="w-20 h-20 rounded-full object-cover object-top shrink-0 border border-[#ebeef3]"
                    fallbackTitle={vet.name}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-[#006c48]">
                      {vet.badgeText}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#012d1d] truncate mt-0.5">
                      {vet.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#006c48]">
                      {vet.credentials}
                    </span>
                    <span className="text-xs text-[#414844] mt-0.5">{vet.experience}</span>
                  </div>
                </div>

                <p className="text-sm text-[#414844] leading-relaxed">{vet.bio}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#ebeef3]">
                <div className="text-xs text-[#414844]">
                  <span className="font-bold text-[#012d1d] tabular-nums">{vet.license}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-semibold text-[#006c48]">{vet.schedule}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollToConnect('book', vet.name)}
                  className="text-xs font-bold text-[#012d1d] hover:text-[#006c48] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SAU Academic Rigor Banner */}
        <div className="p-5 rounded-2xl bg-[#012d1d] text-white flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#1b4332] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#92f7c3]" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold">SAU Academic Rigor</span>
            <span className="text-sm text-[#c1ecd4] mt-0.5 leading-relaxed">
              Every diagnosis is conducted under humane veterinary protocols, adhering to international standards in animal medicine.
            </span>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Us */}
      <section className="w-full bg-[#f1f4f9]/65 border-y border-[#c1c8c2]/35 py-10 md:py-14 mt-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d]">
              Why Dhaka Pet Guardians Trust Us
            </h2>
            <p className="text-sm text-[#414844] mt-1.5">
              A sanctuary built on empathy, medical mastery, and tireless community service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WHY_TRUST_US.map((item) => {
              const Icon =
                item.id === 'affordable'
                  ? Wallet
                  : item.id === 'specialists'
                    ? ShieldCheck
                    : Truck;
              const badgeColors =
                item.tone === 'coral'
                  ? 'bg-[#ffdad2] text-[#3c0700]'
                  : 'bg-[#92f7c3] text-[#002113]';
              return (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-white border border-[#c1c8c2]/45 shadow-xs flex items-start gap-4"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${badgeColors}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-display text-base font-bold text-[#012d1d]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#414844] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Connect With Our Team (Booking & Rescue Forms) */}
      <section
        id="connect-section"
        className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d]">
            Connect With Our Team
          </h2>
          <p className="text-sm text-[#414844]">
            Schedule an appointment or report an animal in distress within seconds.
          </p>
        </div>

        <ConnectForms
          activeFormTab={activeFormTab}
          onTabChange={onFormTabChange}
          preselectedService={preselectedService}
          preselectedDoctor={preselectedDoctor}
          intakes={intakes}
          onAddIntake={onAddIntake}
          onRemoveIntake={onRemoveIntake}
        />
      </section>

      {/* Section 7: Location, Community & Map */}
      <section className="w-full bg-[#f1f4f9]/75 border-t border-[#c1c8c2]/40 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-[#006c48]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Visit or Reach Out
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#012d1d]">
              Conveniently in Dhanmondi
            </h2>
            <p className="text-sm text-[#414844]">
              Central veterinary hospital accessible from all major Dhaka sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6">
              <DhanmondiMapCard />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#c1c8c2]/45 shadow-xs flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#92f7c3] text-[#002113] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-display text-sm font-bold text-[#012d1d]">
                      Clinic Hours
                    </span>
                    <span className="text-xs text-[#181c20] mt-1 tabular-nums">
                      {CLINIC_INFO.clinicHours}
                    </span>
                    <span className="text-xs text-[#ba1a1a] font-bold mt-1 tabular-nums">
                      {CLINIC_INFO.rescueHours}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#c1c8c2]/45 shadow-xs flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#92f7c3] text-[#002113] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-display text-sm font-bold text-[#012d1d]">
                      WhatsApp & Helpline
                    </span>
                    <span className="text-xs text-[#181c20] mt-1 tabular-nums">
                      Support: {CLINIC_INFO.supportPhone}
                    </span>
                    <a
                      href={CLINIC_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#006c48] hover:text-[#012d1d] mt-1.5"
                    >
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Community Non-Profit Commitment */}
              <div className="p-5 rounded-2xl bg-[#1b4332] text-white flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#92f7c3]">
                  Our Non-Profit Commitment
                </span>
                <p className="text-sm text-white/95 leading-relaxed">
                  {CLINIC_INFO.nonProfitPledge}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
