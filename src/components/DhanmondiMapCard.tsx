import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { SafeImage } from './SafeImage';

export function DhanmondiMapCard() {
  const [viewMode, setViewMode] = useState<'map' | 'exterior'>('map');

  return (
    <div className="rounded-3xl bg-white border border-[#c1c8c2]/50 overflow-hidden shadow-sm flex flex-col">
      <div className="px-4 py-3 border-b border-[#c1c8c2]/40 flex items-center justify-between gap-3 bg-[#f1f4f9]/70">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-[#ba1a1a] shrink-0" aria-hidden="true" />
          <span className="text-xs font-bold text-[#012d1d] truncate">
            {CLINIC_INFO.shortAddress}
          </span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#e5e8ee] rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'map'
                ? 'bg-white text-[#012d1d] shadow-xs'
                : 'text-[#414844] hover:text-[#012d1d]'
            }`}
          >
            Street Map
          </button>
          <button
            type="button"
            onClick={() => setViewMode('exterior')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'exterior'
                ? 'bg-white text-[#012d1d] shadow-xs'
                : 'text-[#414844] hover:text-[#012d1d]'
            }`}
          >
            Clinic Photo
          </button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="relative h-64 w-full bg-[#eef2eb] overflow-hidden">
          <svg
            viewBox="0 0 600 280"
            className="w-full h-full object-cover"
            role="img"
            aria-label="Street map of House 42, Road 11, Dhanmondi, Dhaka"
          >
            <rect width="600" height="280" fill="#eef3ec" />
            {/* Dhanmondi Lake */}
            <path
              d="M 420 0 C 445 60, 410 120, 465 180 C 495 215, 470 250, 505 280 L 600 280 L 600 0 Z"
              fill="#cde6df"
            />
            <text x="495" y="135" fill="#276054" fontSize="11" fontWeight="600">
              Dhanmondi Lake
            </text>
            {/* Park Green Areas */}
            <rect x="355" y="24" width="60" height="58" rx="14" fill="#d7ebd8" />
            <text x="364" y="57" fill="#274e3d" fontSize="9.5" fontWeight="600">
              Rabindra
            </text>
            <text x="368" y="69" fill="#274e3d" fontSize="9.5" fontWeight="600">
              Sarobar
            </text>

            {/* Satmasjid Road (Vertical Major Avenue) */}
            <path d="M 135 0 L 165 280" stroke="#ffffff" strokeWidth="18" />
            <path d="M 135 0 L 165 280" stroke="#d5ddd7" strokeWidth="1.5" strokeDasharray="6 6" />
            <text
              x="128"
              y="198"
              fill="#414844"
              fontSize="10"
              fontWeight="700"
              transform="rotate(-84 128 198)"
            >
              Satmasjid Road
            </text>

            {/* Mirpur Road (Far Left) */}
            <path d="M 45 0 L 60 280" stroke="#ffffff" strokeWidth="14" />
            <text
              x="36"
              y="150"
              fill="#717973"
              fontSize="9.5"
              fontWeight="600"
              transform="rotate(-87 36 150)"
            >
              Mirpur Road
            </text>

            {/* Road 11 (Horizontal Street) */}
            <path d="M 50 148 L 440 132" stroke="#ffffff" strokeWidth="15" />
            <path d="M 50 148 L 440 132" stroke="#c1c8c2" strokeWidth="1" />
            <text x="195" y="135" fill="#012d1d" fontSize="11" fontWeight="700">
              Road 11, Dhanmondi
            </text>

            {/* Road 12A & Road 9A */}
            <path d="M 50 82 L 350 72" stroke="#ffffff" strokeWidth="10" />
            <text x="200" y="74" fill="#717973" fontSize="9.5" fontWeight="600">
              Road 9A
            </text>
            <path d="M 60 218 L 450 206" stroke="#ffffff" strokeWidth="10" />
            <text x="210" y="209" fill="#717973" fontSize="9.5" fontWeight="600">
              Road 12A
            </text>

            {/* Clinic Marker at House 42, Road 11 */}
            <g transform="translate(295, 138)">
              <circle cx="0" cy="0" r="24" fill="#006c48" fillOpacity="0.14" />
              <circle cx="0" cy="0" r="10" fill="#741b04" stroke="#ffffff" strokeWidth="3" />
              <rect x="16" y="-20" width="144" height="38" rx="10" fill="#012d1d" />
              <text x="26" y="-3" fill="#ffffff" fontSize="11" fontWeight="700">
                Pawsitive Clinic
              </text>
              <text x="26" y="11" fill="#92f7c3" fontSize="9.5" fontWeight="600">
                House 42 · Open 8 AM–10 PM
              </text>
            </g>
          </svg>

          <a
            href="https://maps.google.com/?q=Road+11+Dhanmondi+Dhaka+Bangladesh"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-[#012d1d] shadow-sm hover:bg-[#92f7c3] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-[#006c48]" aria-hidden="true" />
            <span>Open Directions</span>
          </a>
        </div>
      ) : (
        <div className="relative h-64 w-full bg-[#f1f4f9]">
          <SafeImage
            src={CLINIC_IMAGES.clinicExterior}
            alt="Pawsitive Healthcare Clinic storefront on tree-lined Road 11 in Dhanmondi, Dhaka"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Dhanmondi Road 11 Clinic"
          />
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-white">
            <p className="text-xs font-semibold">{CLINIC_INFO.address}</p>
          </div>
        </div>
      )}
    </div>
  );
}
