import React from 'react';

export const NoParkingSign = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 792">
    <rect width="612" height="792" fill="#ffffff"/>
    <rect x="48" y="21" width="516" height="744" rx="18" fill="#000000"/>
    <rect x="48" y="250" width="516" height="515" rx="18" fill="#ffffff"/>
    <circle cx="306" cy="435" r="153" fill="#ffffff" stroke="#000000" strokeWidth="8"/>
    <rect x="187" y="415" width="238" height="40" fill="#000000"/>
    <text x="306" y="450" textAnchor="middle" fill="#ffffff" fontSize="48" fontWeight="bold">P</text>
  </svg>
);

export const MedicalBanner = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 792">
    <rect width="612" height="792" fill="#1e40af"/>
    <rect x="50" y="50" width="512" height="692" rx="20" fill="#ffffff"/>
    <circle cx="306" cy="350" r="80" fill="#1e40af"/>
    <rect x="286" y="250" width="40" height="200" fill="#ffffff"/>
    <rect x="186" y="330" width="240" height="40" fill="#ffffff"/>
    <text x="306" y="500" textAnchor="middle" fill="#1e40af" fontSize="36" fontWeight="bold">Medical Services</text>
    <text x="306" y="550" textAnchor="middle" fill="#666" fontSize="24">Quality Healthcare Solutions</text>
  </svg>
);

export const SaleInstagramPost = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 792">
    <rect width="612" height="792" fill="#fbbf24"/>
    <circle cx="306" cy="250" r="120" fill="#1e40af"/>
    <text x="306" y="260" textAnchor="middle" fill="#ffffff" fontSize="72" fontWeight="bold">8.8</text>
    <text x="306" y="400" textAnchor="middle" fill="#1e40af" fontSize="64" fontWeight="bold">SPECIAL OFFER</text>
    <text x="306" y="480" textAnchor="middle" fill="#dc2626" fontSize="48" fontWeight="bold">SALE</text>
    <text x="306" y="550" textAnchor="middle" fill="#1e40af" fontSize="28">Limited Time Only</text>
    <rect x="206" y="600" width="200" height="60" rx="30" fill="#dc2626"/>
    <text x="306" y="640" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="bold">SHOP NOW</text>
  </svg>
);

export const PrivatePropertySign = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 792">
    <rect width="612" height="792" fill="#ffffff"/>
    <rect x="48" y="21" width="516" height="744" rx="18" fill="#dc2626"/>
    <rect x="48" y="250" width="516" height="515" rx="18" fill="#ffffff"/>
    <circle cx="306" cy="435" r="153" fill="#ffffff" stroke="#dc2626" strokeWidth="8"/>
    <circle cx="306" cy="435" r="141" fill="#dc2626"/>
    <rect x="187" y="415" width="238" height="40" fill="#ffffff"/>
    <text x="306" y="445" textAnchor="middle" fill="#dc2626" fontSize="36" fontWeight="bold">PRIVATE PROPERTY</text>
    <text x="306" y="650" textAnchor="middle" fill="#000000" fontSize="24" fontWeight="bold">NO TRESPASSING</text>
  </svg>
);

export const BewareOfDogsSign = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 792">
    <rect width="612" height="792" fill="#ffffff"/>
    <rect x="48" y="21" width="516" height="744" rx="18" fill="#dc2626"/>
    <rect x="48" y="250" width="516" height="515" rx="18" fill="#ffffff"/>
    <circle cx="306" cy="435" r="153" fill="#ffffff" stroke="#000000" strokeWidth="8"/>
    {/* Dog silhouette */}
    <path d="M256 350 Q306 300 356 350 Q376 400 356 450 Q306 500 256 450 Q236 400 256 350" fill="#000000"/>
    <path d="M276 330 Q306 310 336 330" stroke="#000000" strokeWidth="4" fill="none"/>
    <circle cx="286" cy="340" r="6" fill="#000000"/>
    <circle cx="326" cy="340" r="6" fill="#000000"/>
    <text x="306" y="580" textAnchor="middle" fill="#000000" fontSize="36" fontWeight="bold">BEWARE OF DOGS</text>
    <text x="306" y="630" textAnchor="middle" fill="#dc2626" fontSize="24" fontWeight="bold">KEEP OUT</text>
  </svg>
);