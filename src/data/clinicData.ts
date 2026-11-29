import heroDogCatImg from '../assets/images/hero_dog_cat.png';
import rescueWorkerImg from '../assets/images/rescue_worker_dhaka.png';
import drAhmedKarimImg from '../assets/images/dr_ahmed_karim.png';
import drSarahJenkinsImg from '../assets/images/dr_sarah_jenkins_1795913499869.jpg';
import clinicExteriorImg from '../assets/images/dhanmondi_clinic_exterior_1795913500124.jpg';

export type NavTab = 'home' | 'services' | 'rescue' | 'vets' | 'about' | 'contact';

export interface ServiceProcedure {
  name: string;
  feeBdt: string;
  duration: string;
  notes: string;
}

export interface ClinicService {
  id: 'treatment' | 'vaccination' | 'wellness' | 'rescue';
  title: string;
  categoryLabel: string;
  startingFee: string;
  summary: string;
  ctaLabel: string;
  bookingServiceValue: string;
  isCommunity?: boolean;
  procedures: ServiceProcedure[];
  protocolHighlights: string[];
}

export interface Veterinarian {
  id: string;
  name: string;
  credentials: string;
  badgeText: string;
  experience: string;
  bio: string;
  license: string;
  schedule: string;
  availableDays: string[];
  timeSlots: string[];
  image: string;
  alt: string;
}

export interface DhakaZone {
  id: string;
  name: string;
  etaMinutes: string;
  activeUnits: number;
  landmarks: string;
}

export interface ImmunizationEntry {
  ageOrInterval: string;
  species: 'Dog' | 'Cat';
  vaccine: string;
  protection: string;
  feeBdt: string;
}

export interface ClinicBooking {
  id: string;
  type: 'book' | 'rescue';
  createdAt: string;
  status: 'Confirmed' | 'Dispatch Alerted' | 'In Triage';
  petNameOrArea: string;
  petTypeOrCondition: string;
  serviceOrReporter: string;
  dateOrPhone: string;
  phone: string;
  notes?: string;
  preferredDoctor?: string;
  photoPreviewName?: string;
}

export const CLINIC_IMAGES = {
  heroDogCat: heroDogCatImg,
  rescueWorker: rescueWorkerImg,
  drAhmedKarim: drAhmedKarimImg,
  drSarahJenkins: drSarahJenkinsImg,
  clinicExterior: clinicExteriorImg,
};

export const CLINIC_INFO = {
  name: 'Pawsitive Clinic',
  fullName: 'Pawsitive Healthcare Clinic',
  address: 'House 42, Road 11, Dhanmondi, Dhaka 1209, Bangladesh',
  shortAddress: 'Dhanmondi Road 11, Dhaka',
  clinicHours: 'Daily Clinic: 8:00 AM – 10:00 PM',
  rescueHours: 'Emergency Rescue Dispatch: 24/7 Service',
  rescuePhoneDisplay: '+880 1711-PAWS',
  rescuePhoneFull: '+880 1711-729700',
  supportPhone: '+880 1711-729748',
  whatsappUrl: 'https://wa.me/8801711729700',
  email: 'care@pawsitivebd.org',
  sauAffiliation:
    'Clinically affiliated with Sher-e-Bangla Agricultural University (SAU) Faculty of Animal Science & Veterinary Medicine.',
  nonProfitPledge:
    '30% of revenue from domestic client visits is re-invested directly into our street animal medical fund, subsidizing vaccination and surgery for over 400 stray cats and dogs monthly across Dhaka city.',
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'treatment',
    title: 'Veterinary Treatment',
    categoryLabel: 'Clinical Medicine',
    startingFee: 'From ৳350',
    summary:
      'General health evaluations, soft tissue surgery, fracture stabilization, wound management, and sterile recovery wards.',
    ctaLabel: 'Explore treatment plans',
    bookingServiceValue: 'General Checkup',
    procedures: [
      {
        name: 'Outpatient Clinical Consultation',
        feeBdt: '৳350',
        duration: '25 min',
        notes: 'Full vitals, temperature, hydration & diagnostic screening',
      },
      {
        name: 'Wound Debridement & Sterile Dressing',
        feeBdt: '৳650',
        duration: '35 min',
        notes: 'Local antiseptic lavage, suturing & pain management',
      },
      {
        name: 'Fracture Splinting & X-Ray Triage',
        feeBdt: '৳1,800',
        duration: '60 min',
        notes: 'Orthopedic stabilization & post-op monitoring',
      },
      {
        name: 'Soft Tissue Spay / Neuter Surgery',
        feeBdt: '৳3,200',
        duration: '90 min',
        notes: 'Gas anesthesia, sterile recovery ward & follow-up check',
      },
    ],
    protocolHighlights: [
      'Sterile oxygen-equipped surgical theatre in Dhanmondi',
      'Humane pain protocols supervised by SAU-certified surgeons',
      'Separate feline & canine recovery wards to prevent stress',
    ],
  },
  {
    id: 'vaccination',
    title: 'Vaccination & Deworming',
    categoryLabel: 'Immunization',
    startingFee: 'From ৳400',
    summary:
      'Rabies shots, Nobivac DHPP, feline tricat protocols, routine internal deworming cards, and microchip registration.',
    ctaLabel: 'View immunization calendar',
    bookingServiceValue: 'Vaccination / Rabies',
    procedures: [
      {
        name: 'Anti-Rabies Immunization (1 Year)',
        feeBdt: '৳400',
        duration: '15 min',
        notes: 'Cold-chain verified vial with official vaccine booklet',
      },
      {
        name: 'Canine Nobivac DHPPi+L',
        feeBdt: '৳1,100',
        duration: '20 min',
        notes: 'Distemper, Hepatitis, Parvovirus, Parainfluenza & Lepto',
      },
      {
        name: 'Feline Tricat Trio (CRP)',
        feeBdt: '৳1,250',
        duration: '20 min',
        notes: 'Calicivirus, Rhinotracheitis & Panleukopenia',
      },
      {
        name: 'Broad-Spectrum Deworming + Health Card',
        feeBdt: '৳300',
        duration: '15 min',
        notes: 'Weight-calibrated dosing & quarterly reminder card',
      },
    ],
    protocolHighlights: [
      'Solar-backed medical cold-chain storage between 2°C–8°C',
      'Official stamped vaccination booklet accepted for pet travel',
      'Complimentary pre-vaccine fever & wellness check included',
    ],
  },
  {
    id: 'wellness',
    title: 'Pet Healthcare & Wellness',
    categoryLabel: 'Preventive Care',
    startingFee: 'From ৳300',
    summary:
      'Clinical nutrition planning, ultrasonic dental scaling, senior canine checkups, and diagnostic blood analysis.',
    ctaLabel: 'Read wellness regimens',
    bookingServiceValue: 'Dental & Scaling',
    procedures: [
      {
        name: 'Complete Blood Count (CBC) & Biochemistry',
        feeBdt: '৳950',
        duration: '30 min',
        notes: 'In-house hematology analyzer with same-day report',
      },
      {
        name: 'Ultrasonic Dental Scaling & Polish',
        feeBdt: '৳2,400',
        duration: '50 min',
        notes: 'Tartar removal, gum check & breath care',
      },
      {
        name: 'Senior Pet Mobility & Cardiac Screen',
        feeBdt: '৳850',
        duration: '40 min',
        notes: 'Joint assessment, kidney panel & custom diet chart',
      },
      {
        name: 'Clinical Nutrition & Weight Plan',
        feeBdt: '৳300',
        duration: '25 min',
        notes: 'Balanced homemade or therapeutic diet tailored for BD climate',
      },
    ],
    protocolHighlights: [
      'In-house pathology lab delivers CBC results within 30 minutes',
      'Dhaka-climate hydration & tick/flea preventive guidance',
      'Tailored geriatric joint & renal care programs',
    ],
  },
  {
    id: 'rescue',
    title: 'Community Animal Rescue',
    categoryLabel: 'Stray Relief',
    startingFee: 'Free / Subsidized',
    summary:
      'Street animal sterilization (CNVR), emergency triage for road-accident strays, post-operative boarding, and adoption matching.',
    ctaLabel: 'Support stray rescue',
    bookingServiceValue: 'Surgery / Spay-Neuter',
    isCommunity: true,
    procedures: [
      {
        name: 'Road-Accident Stray Emergency Triage',
        feeBdt: 'Free / Subsidized',
        duration: '24/7 Urgent',
        notes: 'Stabilization, IV fluids, wound care & pain relief',
      },
      {
        name: 'Community CNVR (Spay/Neuter + Rabies)',
        feeBdt: '৳800 (Sponsor)',
        duration: '3-Day Care',
        notes: 'Ear-notched sterile release back to safe street territory',
      },
      {
        name: 'Post-Op Street Recovery Boarding',
        feeBdt: '৳250 / night',
        duration: 'Daily Ward',
        notes: 'Clean kennel, medicated meals & twice-daily dressing',
      },
      {
        name: 'Deshi Kitten & Puppy Adoption Screen',
        feeBdt: 'Free',
        duration: '30 min',
        notes: 'Dewormed, first-shot vaccinated & guardian matched',
      },
    ],
    protocolHighlights: [
      '30% of every domestic client fee funds free stray trauma care',
      'Dedicated 24/7 rescue ambulance navigating Dhaka alleyways',
      '400+ community cats and dogs vaccinated or sterilized monthly',
    ],
  },
];

export const IMMUNIZATION_CALENDAR: ImmunizationEntry[] = [
  {
    ageOrInterval: '6–8 Weeks',
    species: 'Dog',
    vaccine: 'Puppy DP / DHPPi (1st Dose)',
    protection: 'Parvovirus & Canine Distemper',
    feeBdt: '৳1,100',
  },
  {
    ageOrInterval: '8–9 Weeks',
    species: 'Cat',
    vaccine: 'Feline Tricat (1st Dose)',
    protection: 'Panleukopenia, Calicivirus, Herpesvirus',
    feeBdt: '৳1,250',
  },
  {
    ageOrInterval: '12 Weeks',
    species: 'Dog',
    vaccine: 'DHPPi+L Booster + Anti-Rabies',
    protection: 'Core viral immunity + Rabies protection',
    feeBdt: '৳1,500',
  },
  {
    ageOrInterval: '12 Weeks',
    species: 'Cat',
    vaccine: 'Feline Tricat Booster + Anti-Rabies',
    protection: 'Complete kitten core immunization',
    feeBdt: '৳1,650',
  },
  {
    ageOrInterval: 'Annual',
    species: 'Dog',
    vaccine: 'Annual DHPPi+L & Rabies Renewal',
    protection: 'Year-round immunity + Municipal certificate',
    feeBdt: '৳1,500',
  },
  {
    ageOrInterval: 'Annual',
    species: 'Cat',
    vaccine: 'Annual Tricat & Rabies Renewal',
    protection: 'Maintains indoor/outdoor feline immunity',
    feeBdt: '৳1,650',
  },
];

export const VETERINARIANS: Veterinarian[] = [
  {
    id: 'dr-ahmed-karim',
    name: 'Dr. Ahmed Karim',
    credentials: 'DVM, MS (Surgery - SAU)',
    badgeText: 'SAU Dhaka Alumnus',
    experience: '10+ Years Companion & Stray Surgery',
    bio: 'Pioneered minimally invasive stray animal sterilization techniques in Dhaka. Specializes in orthopedic reconstruction and soft tissue trauma interventions.',
    license: 'BMVD License #SAU-2014-884',
    schedule: 'Mon – Sat (Clinic)',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    timeSlots: ['10:00 AM', '12:30 PM', '4:00 PM', '6:30 PM'],
    image: CLINIC_IMAGES.drAhmedKarim,
    alt: 'Dr. Ahmed Karim, DVM, MS Veterinarian at Pawsitive Healthcare Clinic in Dhaka',
  },
  {
    id: 'dr-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    credentials: 'VMD, Visiting Clinical Fellow',
    badgeText: 'Feline Specialist',
    experience: 'Critical Care & Internal Medicine',
    bio: 'Focuses on feline viral management, neonatal rescue nourishment, and compassionate pain therapies for geriatric and shelter rescues.',
    license: 'Affiliated Specialist',
    schedule: 'Tue – Sun (ICU Lead)',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    timeSlots: ['9:30 AM', '1:00 PM', '5:00 PM', '8:00 PM'],
    image: CLINIC_IMAGES.drSarahJenkins,
    alt: 'Dr. Sarah Jenkins, VMD Feline Specialist & ICU Lead at Pawsitive Healthcare Clinic',
  },
];

export const WHY_TRUST_US = [
  {
    id: 'affordable',
    title: 'Truly Affordable Care',
    description:
      'Transparent, non-profit subsidised rates ensure zero animals are ever denied urgent life-saving care due to financial hardship.',
    tone: 'mint',
  },
  {
    id: 'specialists',
    title: 'Qualified SAU Specialists',
    description:
      'Licensed practitioners with hands-on hospital residency, advanced diagnostics, and compassionate handling expertise.',
    tone: 'sage',
  },
  {
    id: 'fleet',
    title: 'Compassionate Rescue Fleet',
    description:
      '24/7 dedicated rescue crews equipped with capture nets, trauma kits, and warming blankets navigating the heart of Dhaka.',
    tone: 'coral',
  },
] as const;

export const RESCUE_STEPS = [
  {
    step: 1,
    title: 'Share Location & Photo',
    description:
      'Send a quick WhatsApp pin or street landmark with an image of the injured pet.',
  },
  {
    step: 2,
    title: 'Rapid Van & Paramedic Dispatch',
    description:
      'Our triage unit responds promptly across Dhanmondi, Gulshan, Mirpur, Uttara, & Old Dhaka.',
  },
  {
    step: 3,
    title: 'On-Site Triage & Clinic Transfer',
    description:
      'Oxygen support, pain control, splinting, and safe transport to the Dhanmondi intensive care unit.',
  },
];

export const DHAKA_DISPATCH_ZONES: DhakaZone[] = [
  {
    id: 'dhanmondi',
    name: 'Dhanmondi & Kalabagan',
    etaMinutes: '12–18 min',
    activeUnits: 2,
    landmarks: 'Road 11, Satmasjid Road, Rabindra Sarobar, Green Road',
  },
  {
    id: 'mirpur',
    name: 'Mirpur & Mohammadpur',
    etaMinutes: '20–30 min',
    activeUnits: 1,
    landmarks: 'Mirpur 10, Shia Mosque, Town Hall, Lalmatia',
  },
  {
    id: 'gulshan',
    name: 'Gulshan, Banani & Baridhara',
    etaMinutes: '22–32 min',
    activeUnits: 1,
    landmarks: 'Gulshan 1 & 2, Banani Road 11, Mohakhali',
  },
  {
    id: 'uttara',
    name: 'Uttara & Airport Sector',
    etaMinutes: '35–45 min',
    activeUnits: 1,
    landmarks: 'Sector 3, Sector 7, House Building, Jashimuddin',
  },
  {
    id: 'old-dhaka',
    name: 'Old Dhaka & Motijheel',
    etaMinutes: '25–35 min',
    activeUnits: 1,
    landmarks: 'Lalbagh, Chawkbazar, Wari, Sadarghat',
  },
];

export const RESCUE_SPONSOR_TIERS = [
  {
    id: 'vaccine',
    amountBdt: 400,
    title: 'Sponsor Stray Rabies & Deworming',
    impact: 'Protects 1 community dog or cat against rabies for a full year.',
  },
  {
    id: 'cnvr',
    amountBdt: 1200,
    title: 'Sponsor Safe CNVR Sterilization',
    impact: 'Covers surgical spay/neuter, anesthesia, and 3-day recovery boarding.',
  },
  {
    id: 'trauma',
    amountBdt: 2500,
    title: 'Emergency Road-Accident Trauma Kit',
    impact: 'Funds ambulance dispatch, X-ray triage, splinting, and antibiotics.',
  },
];

export const INITIAL_INTAKES: ClinicBooking[] = [
  {
    id: 'PAW-2026-1042',
    type: 'book',
    createdAt: 'Today, 10:15 AM',
    status: 'Confirmed',
    petNameOrArea: 'Milo (Deshi Ginger Tabby)',
    petTypeOrCondition: 'Cat',
    serviceOrReporter: 'Vaccination / Rabies',
    dateOrPhone: '2026-11-29',
    phone: '+880 1712-448910',
    preferredDoctor: 'Dr. Sarah Jenkins',
    notes: 'Annual tricat booster and weight check.',
  },
  {
    id: 'RSC-2026-0891',
    type: 'rescue',
    createdAt: 'Today, 02:40 PM',
    status: 'Dispatch Alerted',
    petNameOrArea: 'Lalmatia Block D, Near Aarong',
    petTypeOrCondition: 'Severe Road Accident / Fractured Limb',
    serviceOrReporter: 'Nadia Rahman',
    dateOrPhone: '+880 1819-330214',
    phone: '+880 1819-330214',
    notes: 'Injured young street dog resting safely inside cardboard box beside pharmacy.',
  },
];
