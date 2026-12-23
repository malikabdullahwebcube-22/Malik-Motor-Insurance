export const BUSINESS_INFO = {
  name: 'Malik Motor Insurance',
  tagline: 'Fast, Reliable Motor Insurance & Vehicle Documentation Services',
  // WhatsApp number in international format (92 + number without leading 0)
  whatsappNumber: '923009210475',
  phoneDisplay: '0300-9210475 | 0313-9210475 | 0333-9210475',
  email: 'malikabdullahkhan233@gmail.com',
  address:
    'Sunset Lane 2, D.H.A Phase II Extension, Phase 2 Commercial Area, Defence Housing Authority, Karachi, 75500, Pakistan',
  workingHours: 'Mon – Sat: 11:00 AM – 9:00 PM',
};

export function getWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like information about your vehicle services.`
  );
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export const OWNERS = [
  {
    id: 1,
    name: 'Malik Ashfaq Ahmed Khan',
    role: 'Founder & Managing Partner',
    experience: '40 Years Experience',
    bio: 'With 40 years of trusted experience in Motor Insurance, Vehicle Ownership Transfers, and Excise & Taxation documentation.',
    // Place your actual photo at client/public/images/owner-1.jpg
    image: '/images/owner-1.jpg',
    phones: ['0300-9210475', '0313-9210475', '0333-9210475'],
  },
  {
    id: 2,
    name: 'Malik M. Shaqeeb Khan',
    role: 'Co-Owner & Operations Partner',
    experience: '10 Years Experience',
    bio: '10 years of hands-on experience leading New Vehicle Registrations, Bike Transfers, Route Permits, Biometric Verification, and Online Tax.',
    // Place your actual photo at client/public/images/owner-2.jpg
    image: '/images/owner-2.jpg',
    phones: ['0313-1094819', '0343-1154756', '0336-2080579'],
  },
];

export const SERVICES = [
  {
    id: 'ownership-change',
    title: 'Vehicle Ownership Change',
    shortDesc: 'Complete car & commercial vehicle ownership transfer handled smoothly from start to finish.',
    badge: 'Most Popular',
    iconName: 'ArrowLeftRight',
    requiredDocuments: [
      'Original Vehicle File (complete)',
      'Original Smart Card / Registration Book',
      'Seller & Buyer Original CNIC (Mandatory)',
      'Biometric Verification of Seller & Buyer',
      'Up-to-date Token Tax Receipt',
      'Sale Deed / Transfer Letter (Form TO)',
    ],
    note: 'Bring the original file and smart card so we can verify everything before submission.',
  },
  {
    id: 'motor-insurance',
    title: '3rd Party Insurance',
    shortDesc: 'Third-Party motor insurance coverage for cars, bikes, and commercial vehicles.',
    badge: 'Instant Policy',
    iconName: 'ShieldCheck',
    requiredDocuments: [
      'Vehicle Registration / Smart Card Copy',
      'Owner CNIC Copy',
      'Vehicle Chassis & Engine Number Details',
      'Previous Policy Copy (if renewing)',
    ],
    note: 'Get competitive rates and quick claim assistance.',
  },
  {
    id: 'new-registration',
    title: 'New Registration',
    shortDesc: 'Hassle-free new car, bike, and commercial vehicle registration with Excise & Taxation.',
    badge: 'Fast Track',
    iconName: 'FileCheck2',
    requiredDocuments: [
      'Original Sale Invoice & Sale Certificate',
      'Owner Original CNIC & Copy',
      'Biometric Verification of Owner',
      'Valid Motor Insurance Policy (if applicable)',
      'Custom / Import Documents (for imported vehicles)',
    ],
    note: 'We guide you on number plate & smart card tracking until delivery.',
  },
  {
    id: 'bike-transfer',
    title: 'Bike Transfer',
    shortDesc: 'Quick two-wheeler ownership transfer with complete file verification and biometric support.',
    badge: 'Same-Day Filing',
    iconName: 'Bike',
    requiredDocuments: [
      'Original Bike File',
      'Original Smart Card / Registration Book',
      'Seller & Buyer Original CNIC (Mandatory)',
      'Biometric Verification Slip',
      'Paid Token Tax / Clearance',
    ],
    note: 'Both original file and smart card are required for clean transfer.',
  },
  {
    id: 'permit',
    title: 'Permit',
    shortDesc: 'Commercial route permits, goods carrier permits, and renewals without long queues.',
    badge: 'Commercial',
    iconName: 'BadgeCheck',
    requiredDocuments: [
      'Vehicle Registration / Smart Card',
      'Fitness Certificate (Passing)',
      'Valid Motor Insurance Policy',
      'Owner CNIC & Driving License Copy',
      'Up-to-date Token Tax & Route Details',
    ],
    note: 'Covers new permits, renewals, and inter-city route endorsements.',
  },
  {
    id: 'biometric-verification',
    title: 'Biometric Verification',
    shortDesc: 'Guided e-Pay & Excise biometric verification for vehicle buyer, seller, and new owners.',
    badge: 'Quick Service',
    iconName: 'Fingerprint',
    requiredDocuments: [
      'Original CNIC of Applicant',
      'Vehicle Registration Number & Chassis Number',
      'Mobile Number (Mandatory)',
    ],
    note: 'Mandatory step for ownership change and new registration.',
  },
  {
    id: 'online-tax',
    title: 'Online Tax',
    shortDesc: 'Instant annual token tax calculation, e-Pay challan generation, and online tax payment.',
    badge: 'Online',
    iconName: 'CreditCard',
    requiredDocuments: [
      'Vehicle Registration Number',
      'Engine Capacity (CC) / Smart Card Copy',
      'Owner CNIC Number',
    ],
    note: 'Avoid late surcharges by keeping your vehicle token tax up to date.',
  },
];
