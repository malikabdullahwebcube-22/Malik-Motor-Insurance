export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', nativeLabel: 'اردو', dir: 'rtl' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl' },
];

export const TRANSLATIONS = {
  en: {
    brandSubtitle: 'Insurance • Transfer • Excise Services',
    nav: {
      services: 'Services',
      docs: 'Required Docs',
      pricing: 'Pricing',
      owners: 'Owners',
      process: 'Process',
      quote: 'Get Quote',
      whatsapp: 'WhatsApp Us',
      whatsappMobile: 'Chat on WhatsApp',
    },
    hero: {
      badge: 'Trusted Vehicle Documentation & Motor Insurance',
      titleStart: 'Complete Motor Insurance &',
      titleHighlight: 'Vehicle Transfer',
      titleEnd: 'Under One Roof',
      descPrefix: 'At',
      descBody:
        ', we handle your Vehicle Ownership Change, New Registration, Bike Transfer, Route Permits, Biometric Verification, and Online Token Tax — fast, transparent, and hassle-free.',
      highlights: [
        'Vehicle Ownership Change',
        'New Registration & Bike Transfer',
        'Permits, Biometric & Online Tax',
      ],
      ctaWhatsapp: 'Contact on WhatsApp',
      ctaBook: 'Book a Service',
      cardTitle: 'Planning Ownership Change?',
      cardSubtitle: 'Keep these essential documents ready',
      cardDocs: [
        'Original Vehicle File (complete)',
        'Original Smart Card / Registration Book',
        'Seller & Buyer Original CNIC',
        'Biometric Verification & Token Tax',
      ],
      cardBtn: 'View All Required Documents',
    },
    services: {
      eyebrow: 'Our Core Services',
      title: 'Everything Your Vehicle Needs, Handled Properly',
      subtitle:
        'Click on Required Documents on any service card to see the exact file, smart card, and ID checklist before visiting.',
      keyReqLabel: 'Key Requirements:',
      reqDocsBtn: 'Required Documents',
      whatsappBtn: 'WhatsApp',
      modalEyebrow: 'Document Checklist',
      modalHeading: 'Documents Required',
      noteLabel: 'Note:',
      sendDocsWhatsapp: 'Send Docs on WhatsApp',
      bookOnline: 'Book Online Now',
      items: {
        'ownership-change': {
          title: 'Vehicle Ownership Change',
          shortDesc:
            'Complete car & commercial vehicle ownership transfer handled smoothly from start to finish.',
          badge: 'Most Popular',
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
        'motor-insurance': {
          title: '3rd Party Insurance',
          shortDesc:
            'Third-Party motor insurance coverage for cars, bikes, and commercial vehicles.',
          badge: 'Instant Policy',
          requiredDocuments: [
            'Vehicle Registration / Smart Card Copy',
            'Owner CNIC Copy',
            'Vehicle Chassis & Engine Number Details',
            'Previous Policy Copy (if renewing)',
          ],
          note: 'Get competitive rates and quick claim assistance.',
        },
        'new-registration': {
          title: 'New Registration',
          shortDesc:
            'Hassle-free new car, bike, and commercial vehicle registration with Excise & Taxation.',
          badge: 'Fast Track',
          requiredDocuments: [
            'Original Sale Invoice & Sale Certificate',
            'Owner Original CNIC & Copy',
            'Biometric Verification of Owner',
            'Valid Motor Insurance Policy (if applicable)',
            'Custom / Import Documents (for imported vehicles)',
          ],
          note: 'We guide you on number plate & smart card tracking until delivery.',
        },
        'bike-transfer': {
          title: 'Bike Transfer',
          shortDesc:
            'Quick two-wheeler ownership transfer with complete file verification and biometric support.',
          badge: 'Same-Day Filing',
          requiredDocuments: [
            'Original Bike File',
            'Original Smart Card / Registration Book',
            'Seller & Buyer Original CNIC (Mandatory)',
            'Biometric Verification Slip',
            'Paid Token Tax / Clearance',
          ],
          note: 'Both original file and smart card are required for clean transfer.',
        },
        permit: {
          title: 'Permit',
          shortDesc:
            'Commercial route permits, goods carrier permits, and renewals without long queues.',
          badge: 'Commercial',
          requiredDocuments: [
            'Vehicle Registration / Smart Card',
            'Fitness Certificate (Passing)',
            'Valid Motor Insurance Policy',
            'Owner CNIC & Driving License Copy',
            'Up-to-date Token Tax & Route Details',
          ],
          note: 'Covers new permits, renewals, and inter-city route endorsements.',
        },
        'biometric-verification': {
          title: 'Biometric Verification',
          shortDesc:
            'Guided e-Pay & Excise biometric verification for vehicle buyer, seller, and new owners.',
          badge: 'Quick Service',
          requiredDocuments: [
            'Original CNIC of Applicant',
            'Vehicle Registration Number & Chassis Number',
            'Mobile Number (Mandatory)',
          ],
          note: 'Mandatory step for ownership change and new registration.',
        },
        'online-tax': {
          title: 'Online Tax',
          shortDesc:
            'Instant annual token tax calculation, e-Pay challan generation, and online tax payment.',
          badge: 'Online',
          requiredDocuments: [
            'Vehicle Registration Number',
            'Engine Capacity (CC) / Smart Card Copy',
            'Owner CNIC Number',
          ],
          note: 'Avoid late surcharges by keeping your vehicle token tax up to date.',
        },
      },
    },
    owners: {
      eyebrow: 'Leadership',
      title: 'Meet the Owners',
      subtitle:
        'Dedicated professionals personally overseeing every vehicle file, transfer, permit, and insurance policy.',
      addPhotoHint: 'Add photo:',
      profiles: {
        1: {
          name: 'Malik Ashfaq Ahmed Khan',
          role: 'Founder & Managing Partner',
          experience: '40 Years Experience',
          bio: 'With 40 years of trusted experience in Motor Insurance, Vehicle Ownership Transfers, and Excise & Taxation documentation.',
        },
        2: {
          name: 'Malik M. Shaqeeb Khan',
          role: 'Co-Owner & Operations Partner',
          experience: '10 Years Experience',
          bio: '10 years of hands-on experience leading New Vehicle Registrations, Bike Transfers, Route Permits, Biometric Verification, and Online Tax.',
        },
      },
    },
    process: {
      eyebrow: 'How It Works',
      title: 'Simple 4-Step Process',
      subtitle:
        'No confusion, no wasted trips. We verify your requirements before you even visit.',
      steps: [
        {
          step: '01',
          title: 'Contact & Document Check',
          desc: 'Message us on WhatsApp or submit the form below. We tell you the exact documents needed (Original File, Smart Card, CNIC, etc.).',
        },
        {
          step: '02',
          title: 'Verification & Biometric',
          desc: 'We verify your vehicle file, token tax status, and complete mandatory biometric verification of both seller and purchaser.',
        },
        {
          step: '03',
          title: 'Fast Official Processing',
          desc: 'Our team handles Excise & Taxation filing, permit clearance, or insurance policy issuance without delays.',
        },
        {
          step: '04',
          title: 'Safe Delivery & Confirmation',
          desc: 'Receive your updated documents, smart card tracking, tax receipt, or insurance policy with full peace of mind.',
        },
      ],
    },
    inquiry: {
      eyebrow: 'Quick Request',
      title: 'Request a Service or Quote',
      subtitle: 'Submit your details below or send them directly to our WhatsApp.',
      successMsg:
        'Thank you! Your request has been saved. Our team will contact you shortly.',
      successWhatsapp: 'Also send on WhatsApp for faster reply',
      errorWhatsapp: 'Contact directly on WhatsApp',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g., Ali Raza',
      phoneLabel: 'Phone / WhatsApp Number *',
      phonePlaceholder: 'e.g., 0300 1234567',
      serviceLabel: 'Select Service *',
      vehicleTypeLabel: 'Vehicle Type',
      vehicleTypes: {
        Car: 'Car',
        Bike: 'Bike',
        Commercial: 'Commercial / Truck / Van',
        Other: 'Other',
      },
      otherService: 'Other',
      vehicleNoLabel: 'Vehicle Registration Number (Optional)',
      vehicleNoPlaceholder: 'e.g., LEA-2023',
      messageLabel: 'Additional Details / Documents Ready',
      messagePlaceholder:
        'Let us know if you have the original file, smart card, or any questions...',
      submitBtn: 'Submit Request',
      submittingBtn: 'Submitting...',
      whatsappBtn: 'Send via WhatsApp',
    },
    footer: {
      desc: 'Your trusted partner for Motor Insurance, Vehicle Ownership Change, New Registration, Bike Transfer, Route Permits, Biometric Verification, and Online Tax.',
      contactHeading: 'Contact Us',
      quickHeading: 'Quick Actions',
      quickDesc:
        'Have questions about required documents or transfer fees? Message us directly.',
      chatBtn: 'Chat on WhatsApp',
      rights: 'All rights reserved.',
      adminPortal: 'Admin Portal',
    },
    reviews: {
      eyebrow: 'Client Reviews',
      title: 'What Our Clients Say',
      subtitle:
        'Real feedback from vehicle owners who trusted us with their files, transfers, and insurance.',
      verifiedLabel: 'Verified Client',
      items: [
        {
          name: 'Haji Muhammad Imran',
          service: 'Vehicle Ownership Change',
          text: 'Their work is excellent and they are very trustworthy people. They even replaced our old file cover with a neat new one and took complete responsibility for the vehicle file — they got our file transferred to our name smoothly without any tension.',
        },
        {
          name: 'Kamran Ahmed',
          service: 'Car Transfer & Biometric',
          text: '100% honest and reliable team. Malik Ashfaq Sahab and his son handled the entire file, biometric verification, and smart card process with full responsibility and delivered everything on time.',
        },
        {
          name: 'Tariq Mehmood',
          service: '3rd Party Insurance & Online Tax',
          text: 'Very respectful and professional service. They checked all documents, renewed our file cover neatly, and completed our vehicle tax and insurance quickly.',
        },
        {
          name: 'Bilal Raza',
          service: 'Bike Transfer',
          text: 'Got my motorcycle transferred in a single visit. They verified both seller and buyer CNICs, arranged biometric, and put a brand-new protective cover on the bike file.',
        },
        {
          name: 'Chaudhry Aslam',
          service: 'Commercial Permit & Fitness',
          text: 'With 40 years of experience, Malik Ashfaq Ahmed Khan knows every detail of Excise and Permit work. Trusted people who take full responsibility until the job is done.',
        },
        {
          name: 'Usman Ghani',
          service: 'New Vehicle Registration',
          text: 'Smooth new car registration from invoice check to smart card tracking. No hidden charges and very clear communication on WhatsApp.',
        },
        {
          name: 'Sajid Hussain',
          service: 'Ownership Change & Tax',
          text: 'They took complete responsibility for my car file and transferred it to my name cleanly. Even changed the worn-out file cover without me asking. Highly recommended!',
        },
      ],
    },
    floatWhatsapp: 'WhatsApp Us',
    credentials: {
      eyebrow: 'Verified & Authorized',
      title: 'Official Authorization & Office Card',
      subtitle:
        'Authorized Third-Party Risk Motor Insurance representative with a verified DHA Karachi office.',
      zoomBtn: 'View Full Size',
      certBadge: 'Authorized Representative',
      certTitle: 'Certificate of Authorization',
      certDesc:
        'Authorized Sales Representative for Third-Party Risk Motor Insurance — The Co-operative Insurance Society Of Pakistan Ltd. (2024 – 2026).',
      cardBadge: 'Official Business Card',
      cardTitle: 'Malik Motors Insurance — Office Card',
      cardDesc:
        'Shop No. 1, Building No. C-5/E, Sunset Lane-2, Phase II, Ext. DHA, Karachi (MDL No. 00095).',
    },
    location: {
      eyebrow: 'Visit Our Office',
      title: 'Find Us on Google Maps',
      subtitle:
        'Visit our DHA Phase II Extension office in Karachi with your original file and documents.',
      officeBadge: 'DHA Phase II Extension, Karachi',
      addressLabel: 'Office Address',
      hoursLabel: 'Working Hours',
      phoneLabel: 'Phone / WhatsApp',
      directionsBtn: 'Open Live Directions in Google Maps',
    },
    pricing: {
      eyebrow: 'Transparent Pricing',
      title: 'Fair & Reasonable Service Charges',
      subtitle:
        'Clear rates with no hidden surprises. Bring your file for an exact, honest quote.',
      noteTitle: 'Important Tax Note:',
      noteBody:
        'Government taxes and official Excise fees are NOT included in our service charges. Our service fees are always kept fair and reasonable.',
      cards: [
        {
          badge: 'Fixed Rate',
          title: 'Seller & Purchaser Biometric',
          price: 'Rs. 300',
          priceNote: 'Both Seller & Buyer',
          desc: 'Complete biometric verification for both seller and purchaser at a very reasonable fixed fee.',
          points: [
            'Covers both Seller & Purchaser biometric',
            'Original CNIC & Mobile Number required',
            'Quick & hassle-free verification',
          ],
          cta: 'Book Biometric on WhatsApp',
          whatsappTopic: 'Seller & Purchaser Biometric (Rs. 300)',
        },
        {
          badge: 'File Inspection',
          title: 'File Transfer (Ownership Change)',
          price: 'After File Check',
          priceNote: 'Without Tax',
          desc: 'Bring your original vehicle file to our office. After checking the file, we give you a fair and reasonable service rate (excluding government tax).',
          points: [
            'Bring Original Vehicle File & Smart Card',
            'Reasonable charges quoted after file inspection',
            'Government taxes are separate (not included)',
            'Full responsibility & new file cover included',
          ],
          cta: 'Ask Quote on WhatsApp',
          whatsappTopic: 'File Transfer / Ownership Change',
        },
        {
          badge: 'Reasonable Rates',
          title: '3rd Party Insurance, Permit & Tax',
          price: 'Fair Charges',
          priceNote: 'Without Tax',
          desc: 'Affordable service charges for 3rd Party Insurance, New Registration, Bike Transfer, Commercial Permits, and Online Tax.',
          points: [
            'Honest & reasonable service fees',
            'Fast processing without long queues',
            'Official tax challans paid transparently',
          ],
          cta: 'Get Rate on WhatsApp',
          whatsappTopic: 'Insurance, Permit or Online Tax',
        },
      ],
    },
  },

  ur: {
    brandSubtitle: 'انشورنس • ٹرانسفر • ایکسائز سروسز',
    nav: {
      services: 'سروسز',
      docs: 'ضروری کاغذات',
      pricing: 'قیمتیں',
      owners: 'مالکان',
      process: 'طریقہ کار',
      quote: 'کوٹیشن حاصل کریں',
      whatsapp: 'واٹس ایپ کریں',
      whatsappMobile: 'واٹس ایپ پر بات کریں',
    },
    hero: {
      badge: 'قابلِ اعتماد وہیکل ڈاکومنٹیشن اور موٹر انشورنس',
      titleStart: 'مکمل موٹر انشورنس اور',
      titleHighlight: 'گاڑی کی ملکیت تبدیلی',
      titleEnd: 'ایک ہی چھت کے نیچے',
      descPrefix: '',
      descBody:
        ' میں ہم آپ کی گاڑی کی ملکیت کی تبدیلی (Ownership Change)، نئی رجسٹریشن، بائیک ٹرانسفر، پرمٹ، بائیومیٹرک تصدیق اور آن لائن ٹیکس کا کام تیز اور شفاف طریقے سے کرتے ہیں۔',
      highlights: [
        'گاڑی کی ملکیت کی تبدیلی',
        'نئی رجسٹریشن اور بائیک ٹرانسفر',
        'پرمٹ، بائیومیٹرک اور آن لائن ٹیکس',
      ],
      ctaWhatsapp: 'واٹس ایپ پر رابطہ کریں',
      ctaBook: 'سروس بک کریں',
      cardTitle: 'ملکیت تبدیل کرانا چاہتے ہیں؟',
      cardSubtitle: 'یہ ضروری کاغذات اپنے ساتھ تیار رکھیں',
      cardDocs: [
        'گاڑی کی اصل فائل (مکمل)',
        'اصل اسمارٹ کارڈ / رجسٹریشن بک',
        'خریدار اور فروخت کنندہ کا اصل شناختی کارڈ',
        'بائیومیٹرک تصدیق اور ٹوکن ٹیکس',
      ],
      cardBtn: 'تمام ضروری کاغذات دیکھیں',
    },
    services: {
      eyebrow: 'ہماری اہم سروسز',
      title: 'آپ کی گاڑی کا ہر کام، مکمل ذمہ داری کے ساتھ',
      subtitle:
        'آنے سے پہلے اصل فائل، اسمارٹ کارڈ اور شناختی کارڈ کی مکمل تفصیل جاننے کے لیے کسی بھی سروس کے "ضروری کاغذات" بٹن پر کلک کریں۔',
      keyReqLabel: 'اہم ضروریات:',
      reqDocsBtn: 'ضروری کاغذات',
      whatsappBtn: 'واٹس ایپ',
      modalEyebrow: 'کاغذات کی فہرست',
      modalHeading: 'درکار کاغذات',
      noteLabel: 'نوٹ:',
      sendDocsWhatsapp: 'واٹس ایپ پر کاغذات بھیجیں',
      bookOnline: 'آن لائن بک کریں',
      items: {
        'ownership-change': {
          title: 'گاڑی کی ملکیت کی تبدیلی (Ownership Change)',
          shortDesc:
            'کار اور کمرشل گاڑیوں کی ملکیت کی منتقلی کا مکمل عمل شروع سے آخر تک آسانی کے ساتھ۔',
          badge: 'سب سے مقبول',
          requiredDocuments: [
            'گاڑی کی اصل فائل (مکمل)',
            'اصل اسمارٹ کارڈ / رجسٹریشن بک',
            'فروخت کنندہ اور خریدار کا اصل شناختی کارڈ (لازمی)',
            'فروخت کنندہ اور خریدار کی بائیومیٹرک تصدیق',
            'اپ ڈیٹ شدہ ٹوکن ٹیکس کی رسید',
            'سیل ڈیڈ / ٹرانسفر لیٹر (Form TO)',
          ],
          note: 'براہ کرم اصل فائل اور اسمارٹ کارڈ ساتھ لائیں تاکہ جمع کرانے سے پہلے مکمل چیکنگ کی جا سکے۔',
        },
        'motor-insurance': {
          title: 'تھرڈ پارٹی انشورنس (3rd Party Insurance)',
          shortDesc:
            'کار، بائیک اور کمرشل گاڑیوں کے لیے فوری تھرڈ پارٹی انشورنس پالیسی۔',
          badge: 'فوری پالیسی',
          requiredDocuments: [
            'گاڑی کی رجسٹریشن / اسمارٹ کارڈ کی کاپی',
            'مالک کے شناختی کارڈ کی کاپی',
            'گاڑی کا چیسس اور انجن نمبر',
            'پرانی انشورنس پالیسی کی کاپی (اگر تجدید ہو)',
          ],
          note: 'مناسب ریٹس اور کلیم میں مکمل رہنمائی حاصل کریں۔',
        },
        'new-registration': {
          title: 'نئی رجسٹریشن',
          shortDesc:
            'نئی کار، بائیک اور کمرشل گاڑیوں کی ایکسائز اینڈ ٹیکسیشن میں فوری رجسٹریشن۔',
          badge: 'فاسٹ ٹریک',
          requiredDocuments: [
            'اصل سیل انوائس اور سیل سرٹیفکیٹ',
            'مالک کا اصل شناختی کارڈ اور کاپی',
            'مالک کی بائیومیٹرک تصدیق',
            'درست موٹر انشورنس پالیسی (اگر لاگو ہو)',
            'کسٹم / امپورٹ کاغذات (درآمد شدہ گاڑیوں کے لیے)',
          ],
          note: 'ہم نمبر پلیٹ اور اسمارٹ کارڈ ملنے تک مکمل رہنمائی کرتے ہیں۔',
        },
        'bike-transfer': {
          title: 'بائیک ٹرانسفر',
          shortDesc:
            'موٹر سائیکل کی ملکیت کی فوری تبدیلی، مکمل فائل ویریفکیشن اور بائیومیٹرک سپورٹ کے ساتھ۔',
          badge: 'اسی دن فائلنگ',
          requiredDocuments: [
            'بائیک کی اصل فائل',
            'اصل اسمارٹ کارڈ / رجسٹریشن بک',
            'فروخت کنندہ اور خریدار کا اصل شناختی کارڈ (لازمی)',
            'بائیومیٹرک تصدیق کی سلپ',
            'ادا شدہ ٹوکن ٹیکس / کلیئرنس',
          ],
          note: 'صاف ٹرانسفر کے لیے اصل فائل اور اسمارٹ کارڈ دونوں کا ہونا ضروری ہے۔',
        },
        permit: {
          title: 'پرمٹ',
          shortDesc:
            'کمرشل روٹ پرمٹ، گڈز کیریئر پرمٹ اور ان کی تجدید بغیر لمبی قطاروں کے۔',
          badge: 'کمرشل',
          requiredDocuments: [
            'گاڑی کی رجسٹریشن / اسمارٹ کارڈ',
            'فٹنس سرٹیفکیٹ (پاسنگ)',
            'درست موٹر انشورنس پالیسی',
            'مالک کا شناختی کارڈ اور ڈرائیونگ لائسنس کی کاپی',
            'اپ ڈیٹ شدہ ٹوکن ٹیکس اور روٹ کی تفصیل',
          ],
          note: 'نئے پرمٹ، تجدید اور انٹر سٹی روٹ پرمٹ کی سہولت موجود ہے۔',
        },
        'biometric-verification': {
          title: 'بائیومیٹرک تصدیق',
          shortDesc:
            'خریدار، فروخت کنندہ اور نئے مالکان کے لیے ای پے اور ایکسائز بائیومیٹرک تصدیق۔',
          badge: 'فوری سروس',
          requiredDocuments: [
            'درخواست گزار کا اصل شناختی کارڈ',
            'گاڑی کا رجسٹریشن نمبر اور چیسس نمبر',
            'موبائل نمبر (لازمی)',
          ],
          note: 'ملکیت کی تبدیلی اور نئی رجسٹریشن کے لیے لازمی مرحلہ ہے۔',
        },
        'online-tax': {
          title: 'آن لائن ٹیکس',
          shortDesc:
            'سالانہ ٹوکن ٹیکس کا فوری حساب، ای پے چالان اور آن لائن ٹیکس کی ادائیگی۔',
          badge: 'آن لائن',
          requiredDocuments: [
            'گاڑی کا رجسٹریشن نمبر',
            'انجن کی طاقت (CC) / اسمارٹ کارڈ کی کاپی',
            'مالک کا شناختی کارڈ نمبر',
          ],
          note: 'لیٹ فیس سے بچنے کے لیے اپنا ٹوکن ٹیکس وقت پر ادا کریں۔',
        },
      },
    },
    owners: {
      eyebrow: 'قیادت',
      title: 'کمپنی کے مالکان سے ملیے',
      subtitle:
        'تجربہ کار ماہرین جو خود ہر گاڑی کی فائل، ٹرانسفر، پرمٹ اور انشورنس پالیسی کی نگرانی کرتے ہیں۔',
      addPhotoHint: 'تصویر شامل کریں:',
      profiles: {
        1: {
          name: 'ملک اشفاق احمد خان',
          role: 'بانی اور منیجنگ پارٹنر',
          experience: '40 سال کا تجربہ',
          bio: 'موٹر انشورنس، گاڑی کی ملکیت کی تبدیلی اور ایکسائز اینڈ ٹیکسیشن کے کاغذات میں 40 سال کا قابلِ اعتماد تجربہ۔',
        },
        2: {
          name: 'ملک محمد شکیب خان',
          role: 'شریکِ مالک اور آپریشنز پارٹنر',
          experience: '10 سال کا تجربہ',
          bio: 'نئی گاڑیوں کی رجسٹریشن، بائیک ٹرانسفر، روٹ پرمٹ، بائیومیٹرک تصدیق اور آن لائن ٹیکس میں 10 سال کا تجربہ۔',
        },
      },
    },
    process: {
      eyebrow: 'طریقہ کار',
      title: 'آسان 4 مراحل',
      subtitle:
        'کوئی الجھن نہیں، کوئی فضول چکر نہیں۔ آنے سے پہلے ہی ہم آپ کے کاغذات چیک کر لیتے ہیں۔',
      steps: [
        {
          step: '01',
          title: 'رابطہ اور کاغذات کی جانچ',
          desc: 'واٹس ایپ پر میسج کریں یا نیچے فارم پُر کریں۔ ہم آپ کو اصل فائل، اسمارٹ کارڈ اور دیگر ضروری کاغذات کی فہرست بتاتے ہیں۔',
        },
        {
          step: '02',
          title: 'تصدیق اور بائیومیٹرک',
          desc: 'ہم آپ کی گاڑی کی فائل اور ٹوکن ٹیکس چیک کرتے ہیں، اور فروخت کنندہ اور خریدار دونوں کی لازمی بائیومیٹرک تصدیق مکمل کراتے ہیں۔',
        },
        {
          step: '03',
          title: 'تیز سرکاری کارروائی',
          desc: 'ہماری ٹیم بغیر کسی تاخیر کے ایکسائز فائلنگ، پرمٹ کلیئرنس یا انشورنس پالیسی مکمل کرتی ہے۔',
        },
        {
          step: '04',
          title: 'محفوظ حوالگی اور تصدیق',
          desc: 'اپنے اپ ڈیٹ شدہ کاغذات، اسمارٹ کارڈ ٹریکنگ، ٹیکس رسید یا انشورنس پالیسی مکمل اطمینان کے ساتھ حاصل کریں۔',
        },
      ],
    },
    inquiry: {
      eyebrow: 'فوری درخواست',
      title: 'سروس یا کوٹیشن کے لیے رابطہ کریں',
      subtitle: 'اپنی تفصیلات نیچے درج کریں یا براہِ راست واٹس ایپ پر بھیجیں۔',
      successMsg:
        'شکریہ! آپ کی درخواست محفوظ کر لی گئی ہے۔ ہماری ٹیم جلد آپ سے رابطہ کرے گی۔',
      successWhatsapp: 'تیز جواب کے لیے واٹس ایپ پر بھی بھیجیں',
      errorWhatsapp: 'براہِ راست واٹس ایپ پر رابطہ کریں',
      nameLabel: 'آپ کا نام *',
      namePlaceholder: 'مثال: علی رضا',
      phoneLabel: 'فون / واٹس ایپ نمبر *',
      phonePlaceholder: 'مثال: 0300 1234567',
      serviceLabel: 'سروس منتخب کریں *',
      vehicleTypeLabel: 'گاڑی کی قسم',
      vehicleTypes: {
        Car: 'کار',
        Bike: 'بائیک',
        Commercial: 'کمرشل / ٹرک / وین',
        Other: 'دیگر',
      },
      otherService: 'دیگر',
      vehicleNoLabel: 'گاڑی کا رجسٹریشن نمبر (اختیاری)',
      vehicleNoPlaceholder: 'مثال: LEA-2023',
      messageLabel: 'مزید تفصیلات / دستیاب کاغذات',
      messagePlaceholder:
        'بتائیں کہ آپ کے پاس اصل فائل، اسمارٹ کارڈ موجود ہے یا کوئی سوال ہے...',
      submitBtn: 'درخواست جمع کرائیں',
      submittingBtn: 'بھیجا جا رہا ہے...',
      whatsappBtn: 'واٹس ایپ پر بھیجیں',
    },
    footer: {
      desc: 'موٹر انشورنس، گاڑی کی ملکیت کی تبدیلی، نئی رجسٹریشن، بائیک ٹرانسفر، روٹ پرمٹ، بائیومیٹرک تصدیق اور آن لائن ٹیکس کے لیے آپ کا قابلِ اعتماد ساتھی۔',
      contactHeading: 'رابطہ کریں',
      quickHeading: 'فوری رابطہ',
      quickDesc:
        'ضروری کاغذات یا فیس کے بارے میں جاننا چاہتے ہیں؟ ہمیں براہِ راست میسج کریں۔',
      chatBtn: 'واٹس ایپ پر چیٹ کریں',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      adminPortal: 'ایڈمن پورٹل',
    },
    reviews: {
      eyebrow: 'کلائنٹس کے ریویوز',
      title: 'ہمارے کلائنٹس کی رائے',
      subtitle:
        'ان صارفین کے تاثرات جنہوں نے اپنی گاڑی کی فائل، ٹرانسفر اور انشورنس کے لیے ہم پر اعتماد کیا۔',
      verifiedLabel: 'تصدیق شدہ کلائنٹ',
      items: [
        {
          name: 'حاجی محمد عمران',
          service: 'گاڑی کی ملکیت کی تبدیلی',
          text: 'ان کا کام بہت اچھا ہے اور یہ بہت ہی ٹرسٹڈ لوگ ہیں۔ یہ فائل کے کور بھی چینج کر کے دیتے ہیں اور مکمل طور پر فائل کی ذمہ داری لے لیتے ہیں — انہوں نے ہماری گاڑی کی فائل باآسانی ہمارے نام پر کروائی تھی۔',
        },
        {
          name: 'کامران احمد',
          service: 'کار ٹرانسفر اور بائیومیٹرک',
          text: 'نہایت ایماندار اور قابلِ اعتماد لوگ ہیں۔ ملک اشفاق صاحب اور ان کے بیٹے نے پوری فائل، بائیومیٹرک تصدیق اور اسمارٹ کارڈ کا کام مکمل ذمہ داری کے ساتھ وقت پر مکمل کروایا۔',
        },
        {
          name: 'طارق محمود',
          service: 'تھرڈ پارٹی انشورنس اور آن لائن ٹیکس',
          text: 'بہت عمدہ سروس ہے۔ انہوں نے تمام کاغذات چیک کیے، پرانی فائل کا نیا کور لگایا اور ہماری انشورنس اور ٹوکن ٹیکس فوری مکمل کر دیا۔',
        },
        {
          name: 'بلال رضا',
          service: 'بائیک ٹرانسفر',
          text: 'ایک ہی وزٹ میں میری موٹر سائیکل کا ٹرانسفر ہو گیا۔ انہوں نے سیلر اور خریدار کے شناختی کارڈ چیک کیے، بائیومیٹرک کروایا اور بائیک کی فائل پر نیا کور بھی لگا کر دیا۔',
        },
        {
          name: 'چوہدری اسلم',
          service: 'کمرشل پرمٹ اور فٹنس',
          text: 'ملک اشفاق احمد خان کا 40 سالہ تجربہ ان کے کام میں نظر آتا ہے۔ انتہائی ٹرسٹڈ لوگ ہیں جو کام مکمل ہونے تک پوری ذمہ داری نبھاتے ہیں۔',
        },
        {
          name: 'عثمان غنی',
          service: 'نئی گاڑی کی رجسٹریشن',
          text: 'نئی کار کی رجسٹریشن بہت آسانی سے ہو گئی۔ واٹس ایپ پر ہر مرحلے کی اپ ڈیٹ ملتی رہی اور اسمارٹ کارڈ بھی وقت پر مل گیا۔',
        },
        {
          name: 'ساجد حسین',
          service: 'ملکیت کی تبدیلی اور ٹیکس',
          text: 'انہوں نے میری گاڑی کی فائل کی مکمل ذمہ داری لی اور میرے نام پر ٹرانسفر کروائی۔ پرانی فائل کا کور بھی خود ہی نیا کر کے دیا۔ بے حد شکریہ!',
        },
      ],
    },
    floatWhatsapp: 'واٹس ایپ کریں',
    credentials: {
      eyebrow: 'مستند اور منظور شدہ',
      title: 'سرکاری سرٹیفکیٹ اور آفس کارڈ',
      subtitle:
        'تھرڈ پارٹی موٹر انشورنس کے منظور شدہ نمائندے اور ڈی ایچ اے کراچی میں تصدیق شدہ آفس۔',
      zoomBtn: 'بڑا کر کے دیکھیں',
      certBadge: 'منظور شدہ نمائندہ',
      certTitle: 'اجازت نامہ سرٹیفکیٹ (Certificate of Authorization)',
      certDesc:
        'دی کوآپریٹو انشورنس سوسائٹی آف پاکستان لمیٹڈ کی جانب سے تھرڈ پارٹی رسک موٹر انشورنس کے منظور شدہ سیلز نمائندے (2024 – 2026)۔',
      cardBadge: 'آفیشل وزٹنگ کارڈ',
      cardTitle: 'ملک موٹرز انشورنس — آفس کارڈ',
      cardDesc:
        'شاپ نمبر 1، بلڈنگ نمبر C-5/E، سن سیٹ لین 2، فیز 2 ایکسٹینشن، ڈی ایچ اے کراچی (MDL No. 00095)۔',
    },
    location: {
      eyebrow: 'ہمارا آفس',
      title: 'گوگل میپس پر ہماری لوکیشن دیکھیں',
      subtitle:
        'اپنی اصل فائل اور کاغذات کے ساتھ ہمارے ڈی ایچ اے فیز 2 ایکسٹینشن، کراچی آفس تشریف لائیں۔',
      officeBadge: 'ڈی ایچ اے فیز 2 ایکسٹینشن، کراچی',
      addressLabel: 'آفس کا پتہ',
      hoursLabel: 'اوقاتِ کار',
      phoneLabel: 'فون / واٹس ایپ',
      directionsBtn: 'گوگل میپس پر لائیو راستہ دیکھیں',
    },
    pricing: {
      eyebrow: 'شفاف قیمتیں',
      title: 'مناسب اور معقول سروس چارجز',
      subtitle:
        'بالکل واضح ریٹس۔ فائل نام پر کروانے کے لیے اپنی فائل ساتھ لائیں، ہم دیکھ کر مناسب پیسے بتا دیتے ہیں۔',
      noteTitle: 'ٹیکس سے متعلق اہم نوٹ:',
      noteBody:
        'حکومتی ٹیکس ہمارے کام کی فیس میں شامل نہیں ہوتا۔ ہماری سروس کے پیسے ہمیشہ مناسب اور معقول ہوتے ہیں۔',
      cards: [
        {
          badge: 'مقررہ فیس',
          title: 'سیلر اور پرچیزر بائیومیٹرک',
          price: '300 روپے',
          priceNote: 'سیلر اور پرچیزر دونوں',
          desc: 'اگر سیلر اور پرچیزر دونوں کے بائیومیٹرک کرانے ہیں تو صرف 300 روپے فیس ہے۔',
          points: [
            'سیلر اور خریدار دونوں کی بائیومیٹرک تصدیق',
            'اصل شناختی کارڈ اور موبائل نمبر لازمی ہے',
            'فوری اور آسان تصدیق',
          ],
          cta: 'واٹس ایپ پر بک کریں',
          whatsappTopic: 'Seller & Purchaser Biometric (300 PKR)',
        },
        {
          badge: 'فائل چیکنگ کے بعد',
          title: 'فائل نام پر کروانا (Ownership Change)',
          price: 'فائل دیکھ کر ریٹ',
          priceNote: 'وداؤٹ ٹیکس (بغیر ٹیکس)',
          desc: 'اگر فائل نام پر کروانی ہے تو آپ کو اپنی اصل فائل لانی پڑے گی، فائل دیکھ کر ہم مناسب پیسے بتاتے ہیں (وداؤٹ ٹیکس)۔',
          points: [
            'اصل فائل اور اسمارٹ کارڈ ساتھ لانا ضروری ہے',
            'فائل چیک کرنے کے بعد انتہائی مناسب چارجز',
            'حکومتی ٹیکس ہمارے کام میں شامل نہیں ہوتا',
            'فائل کی مکمل ذمہ داری اور نیا کور شامل ہے',
          ],
          cta: 'واٹس ایپ پر معلومات لیں',
          whatsappTopic: 'Vehicle File Ownership Change',
        },
        {
          badge: 'مناسب چارجز',
          title: 'تھرڈ پارٹی انشورنس، پرمٹ اور ٹیکس',
          price: 'مناسب فیس',
          priceNote: 'وداؤٹ ٹیکس',
          desc: 'تھرڈ پارٹی انشورنس، نئی رجسٹریشن، بائیک ٹرانسفر، پرمٹ اور آن لائن ٹیکس کے لیے نہایت مناسب سروس چارجز۔',
          points: [
            'ایماندارانہ اور مناسب سروس فیس',
            'بغیر لمبی قطاروں کے تیز کام',
            'سرکاری ٹیکس چالان مکمل شفافیت کے ساتھ',
          ],
          cta: 'واٹس ایپ پر ریٹ پوچھیں',
          whatsappTopic: 'Insurance, Permit or Online Tax',
        },
      ],
    },
  },

  ar: {
    brandSubtitle: 'التأمين • نقل الملكية • خدمات المرور',
    nav: {
      services: 'الخدمات',
      docs: 'المستندات المطلوبة',
      pricing: 'الأسعار',
      owners: 'المالكون',
      process: 'آلية العمل',
      quote: 'اطلب عرض سعر',
      whatsapp: 'واتساب',
      whatsappMobile: 'تواصل عبر واتساب',
    },
    hero: {
      badge: 'خدمات موثوقة لتأمين وتوثيق المركبات',
      titleStart: 'تأمين المركبات الكامل و',
      titleHighlight: 'نقل ملكية السيارة',
      titleEnd: 'تحت سقف واحد',
      descPrefix: 'في ',
      descBody:
        '، ننجز لكم نقل ملكية المركبات، التسجيل الجديد، نقل الدراجات النارية، التصاريح، التحقق البيومتري، ودفع الضرائب عبر الإنترنت بسرعة وشفافية تامة.',
      highlights: [
        'نقل ملكية المركبات',
        'التسجيل الجديد ونقل الدراجات',
        'التصاريح، البصمة والضريبة الإلكترونية',
      ],
      ctaWhatsapp: 'تواصل عبر واتساب',
      ctaBook: 'احجز خدمة',
      cardTitle: 'هل تخطط لنقل الملكية؟',
      cardSubtitle: 'جهّز هذه المستندات الأساسية مسبقاً',
      cardDocs: [
        'الملف الأصلي للمركبة (كامل)',
        'البطاقة الذكية الأصلية / دفتر التسجيل',
        'الهوية الأصلية للبائع والمشتري',
        'التحقق البيومتري وإيصال الضريبة',
      ],
      cardBtn: 'عرض جميع المستندات المطلوبة',
    },
    services: {
      eyebrow: 'خدماتنا الأساسية',
      title: 'كل ما تحتاجه مركبتك، بإتقان واحترافية',
      subtitle:
        'اضغط على "المستندات المطلوبة" في أي خدمة لمعرفة الأوراق المطلوبة مثل الملف الأصلي والبطاقة الذكية قبل زيارتنا.',
      keyReqLabel: 'المتطلبات الأساسية:',
      reqDocsBtn: 'المستندات المطلوبة',
      whatsappBtn: 'واتساب',
      modalEyebrow: 'قائمة المستندات',
      modalHeading: 'المستندات المطلوبة',
      noteLabel: 'ملاحظة:',
      sendDocsWhatsapp: 'أرسل المستندات عبر واتساب',
      bookOnline: 'احجز الآن',
      items: {
        'ownership-change': {
          title: 'نقل ملكية المركبة',
          shortDesc:
            'إتمام نقل ملكية السيارات والمركبات التجارية بسلاسة من البداية إلى النهاية.',
          badge: 'الأكثر طلباً',
          requiredDocuments: [
            'الملف الأصلي للمركبة (كامل)',
            'البطاقة الذكية الأصلية / دفتر التسجيل',
            'الهوية الوطنية الأصلية للبائع والمشتري (إلزامي)',
            'التحقق البيومتري للبائع والمشتري',
            'إيصال سداد الضريبة السنوية المحدّث',
            'عقد البيع / خطاب التنازل (Form TO)',
          ],
          note: 'يرجى إحضار الملف الأصلي والبطاقة الذكية للتحقق قبل التقديم.',
        },
        'motor-insurance': {
          title: 'تأمين ضد الغير (3rd Party Insurance)',
          shortDesc:
            'تأمين ضد الغير للسيارات، الدراجات النارية، والمركبات التجارية.',
          badge: 'بوليصة فورية',
          requiredDocuments: [
            'صورة البطاقة الذكية / تسجيل المركبة',
            'صورة هوية المالك',
            'تفاصيل رقم الشاسيه والمحرك',
            'صورة بوليصة التأمين السابقة (عند التجديد)',
          ],
          note: 'احصل على أفضل الأسعار ومساعدة سريعة في المطالبات.',
        },
        'new-registration': {
          title: 'تسجيل مركبة جديدة',
          shortDesc:
            'تسجيل السيارات والدراجات والمركبات التجارية الجديدة لدى إدارة المرور والضرائب بسهولة.',
          badge: 'مسار سريع',
          requiredDocuments: [
            'فاتورة الشراء الأصلية وشهادة البيع',
            'الهوية الأصلية للمالك وصورة عنها',
            'التحقق البيومتري للمالك',
            'بوليصة تأمين سارية المفعول (إن وجدت)',
            'مستندات الجمارك / الاستيراد (للمركبات المستوردة)',
          ],
          note: 'نتابع معك إصدار اللوحات والبطاقة الذكية حتى الاستلام.',
        },
        'bike-transfer': {
          title: 'نقل ملكية الدراجة النارية',
          shortDesc:
            'نقل ملكية الدراجات النارية بسرعة مع فحص كامل للملف ودعم التحقق البيومتري.',
          badge: 'إنجاز في نفس اليوم',
          requiredDocuments: [
            'الملف الأصلي للدراجة النارية',
            'البطاقة الذكية الأصلية / دفتر التسجيل',
            'الهوية الوطنية الأصلية للبائع والمشتري (إلزامي)',
            'إيصال التحقق البيومتري',
            'إيصال سداد الضريبة / براءة الذمة',
          ],
          note: 'يلزم وجود الملف الأصلي والبطاقة الذكية لإتمام النقل بسلاسة.',
        },
        permit: {
          title: 'تصاريح المركبات',
          shortDesc:
            'تصاريح الطرق التجارية، تصاريح نقل البضائع، وتجديدها دون انتظار طويل.',
          badge: 'تجاري',
          requiredDocuments: [
            'تسجيل المركبة / البطاقة الذكية',
            'شهادة الفحص الفني (اللياقة)',
            'بوليصة تأمين مركبة سارية',
            'صورة هوية المالك ورخصة القيادة',
            'إيصال الضريبة المحدّث وتفاصيل خط السير',
          ],
          note: 'يشمل التصاريح الجديدة والتجديد وتصاريح النقل بين المدن.',
        },
        'biometric-verification': {
          title: 'التحقق البيومتري',
          shortDesc:
            'خدمة التحقق البيومتري الموجهة للبائع والمشتري والملاك الجدد.',
          badge: 'خدمة سريعة',
          requiredDocuments: [
            'الهوية الوطنية الأصلية لمقدم الطلب',
            'رقم تسجيل المركبة ورقم الشاسيه',
            'رقم الجوال (إلزامي)',
          ],
          note: 'خطوة إلزامية لنقل الملكية والتسجيل الجديد.',
        },
        'online-tax': {
          title: 'الضريبة الإلكترونية',
          shortDesc:
            'حساب فوري للضريبة السنوية للمركبة، إصدار الفاتورة، والدفع الإلكتروني.',
          badge: 'إلكتروني',
          requiredDocuments: [
            'رقم تسجيل المركبة',
            'سعة المحرك (CC) / صورة البطاقة الذكية',
            'رقم الهوية الوطنية للمالك',
          ],
          note: 'تجنب غرامات التأخير عبر سداد ضريبة مركبتك في موعدها.',
        },
      },
    },
    owners: {
      eyebrow: 'الإدارة',
      title: 'تعرّف على المالكين',
      subtitle:
        'خبراء متخصصون يشرفون شخصياً على كل ملف مركبة، نقل ملكية، تصريح، وبوليصة تأمين.',
      addPhotoHint: 'أضف الصورة:',
      profiles: {
        1: {
          name: 'ملك إشفاق أحمد خان',
          role: 'المؤسس والمدير العام',
          experience: 'خبرة 40 سنة',
          bio: 'خبرة موثوقة تمتد إلى 40 عاماً في تأمين المركبات، نقل الملكية، وإجراءات المرور والضرائب.',
        },
        2: {
          name: 'ملك محمد شكيب خان',
          role: 'شريك ومدير العمليات',
          experience: 'خبرة 10 سنوات',
          bio: 'خبرة 10 سنوات في تسجيل المركبات الجديدة، نقل الدراجات، تصاريح الطرق، التحقق البيومتري، والضريبة الإلكترونية.',
        },
      },
    },
    process: {
      eyebrow: 'كيف نعمل',
      title: '4 خطوات بسيطة',
      subtitle:
        'بلا تعقيد أو مشاوير إضافية. نتحقق من مستنداتك قبل زيارتك.',
      steps: [
        {
          step: '01',
          title: 'التواصل وفحص المستندات',
          desc: 'راسلنا عبر واتساب أو أرسل النموذج أدناه لنخبرك بالمستندات المطلوبة بدقة (الملف الأصلي، البطاقة الذكية، الهوية).',
        },
        {
          step: '02',
          title: 'التحقق والبصمة',
          desc: 'نفحص ملف المركبة وحالة الضريبة، ونستكمل التحقق البيومتري الإلزامي لكل من البائع والمشتري.',
        },
        {
          step: '03',
          title: 'إنجاز رسمي سريع',
          desc: 'يتولى فريقنا إجراءات المرور، تخليص التصاريح، أو إصدار بوليصة التأمين دون تأخير.',
        },
        {
          step: '04',
          title: 'تسليم آمن وتأكيد',
          desc: 'استلم مستنداتك المحدثة، متابعة البطاقة الذكية، إيصال الضريبة، أو بوليصة التأمين بكل راحة بال.',
        },
      ],
    },
    inquiry: {
      eyebrow: 'طلب سريع',
      title: 'اطلب خدمة أو عرض سعر',
      subtitle: 'أرسل بياناتك أدناه أو تواصل معنا مباشرة عبر واتساب.',
      successMsg: 'شكراً لك! تم حفظ طلبك بنجاح وسيتواصل معك فريقنا قريباً.',
      successWhatsapp: 'أرسل عبر واتساب أيضاً للرد السريع',
      errorWhatsapp: 'تواصل مباشرة عبر واتساب',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'مثال: علي رضا',
      phoneLabel: 'رقم الهاتف / واتساب *',
      phonePlaceholder: 'مثال: 0300 1234567',
      serviceLabel: 'اختر الخدمة *',
      vehicleTypeLabel: 'نوع المركبة',
      vehicleTypes: {
        Car: 'سيارة',
        Bike: 'دراجة نارية',
        Commercial: 'تجاري / شاحنة / فان',
        Other: 'أخرى',
      },
      otherService: 'أخرى',
      vehicleNoLabel: 'رقم لوحة المركبة (اختياري)',
      vehicleNoPlaceholder: 'مثال: LEA-2023',
      messageLabel: 'تفاصيل إضافية / المستندات الجاهزة',
      messagePlaceholder:
        'أخبرنا إذا كان لديك الملف الأصلي والبطاقة الذكية أو أي استفسار...',
      submitBtn: 'إرسال الطلب',
      submittingBtn: 'جاري الإرسال...',
      whatsappBtn: 'إرسال عبر واتساب',
    },
    footer: {
      desc: 'شريكك الموثوق لتأمين المركبات، نقل الملكية، التسجيل الجديد، نقل الدراجات، التصاريح، التحقق البيومتري، والضريبة الإلكترونية.',
      contactHeading: 'تواصل معنا',
      quickHeading: 'إجراءات سريعة',
      quickDesc: 'هل لديك استفسار حول المستندات أو الرسوم؟ راسلنا مباشرة.',
      chatBtn: 'محادثة واتساب',
      rights: 'جميع الحقوق محفوظة.',
      adminPortal: 'لوحة الإدارة',
    },
    reviews: {
      eyebrow: 'آراء العملاء',
      title: 'ماذا يقول عملاؤنا',
      subtitle:
        'تجارب حقيقية لعملاء وثقوا بنا لإنجاز ملفات مركباتهم ونقل الملكية والتأمين.',
      verifiedLabel: 'عميل موثوق',
      items: [
        {
          name: 'الحاج محمد عمران',
          service: 'نقل ملكية المركبة',
          text: 'عملهم ممتاز جداً وهم أشخاص موثوقون للغاية. حتى أنهم يقومون بتغيير غلاف الملف القديم بآخر جديد، ويتحملون المسؤولية الكاملة عن الملف — فقد أنجزوا نقل ملكية ملف سيارتنا باسمنا بكل سهولة.',
        },
        {
          name: 'كامران أحمد',
          service: 'نقل السيارة والبصمة',
          text: 'فريق أمين ومحترف 100%. تولّى ملك إشفاق ونجله كامل إجراءات الملف والتحقق البيومتري والبطاقة الذكية بمسؤولية تامة وفي الوقت المحدد.',
        },
        {
          name: 'طارق محمود',
          service: 'تأمين ضد الغير والضريبة الإلكترونية',
          text: 'خدمة راقية وسريعة جداً. قاموا بمراجعة جميع المستندات وتجديد غلاف الملف وإتمام التأمين والضريبة بسرعة.',
        },
        {
          name: 'بلال رضا',
          service: 'نقل ملكية الدراجة',
          text: 'أنجزت نقل ملكية دراجتي في زيارة واحدة. تحققوا من هويات البائع والمشتري وأكملوا البصمة ووضعوا غلافاً جديداً للملف.',
        },
        {
          name: 'شودري أسلم',
          service: 'تصاريح المركبات التجارية',
          text: 'خبرة 40 عاماً تظهر بوضوح في دقة عمل ملك إشفاق أحمد خان. أشخاص محل ثقة ويتحملون المسؤولية الكاملة حتى انتهاء المعاملة.',
        },
        {
          name: 'عثمان غني',
          service: 'تسجيل مركبة جديدة',
          text: 'تسجيل سيارتي الجديدة تم بسلاسة تامة مع متابعة مستمرة عبر واتساب حتى استلام البطاقة الذكية.',
        },
        {
          name: 'ساجد حسين',
          service: 'نقل الملكية والضريبة',
          text: 'تحملوا المسؤولية الكاملة عن ملف سيارتي ونقلوه باسمي دون أي متاعب، كما قاموا بتجديد غلاف الملف مجاناً.',
        },
      ],
    },
    floatWhatsapp: 'واتساب',
    credentials: {
      eyebrow: 'موثق ومعتمد',
      title: 'شهادة الاعتماد وبطاقة المكتب',
      subtitle:
        'ممثل مبيعات معتمد لتأمين المركبات ضد الغير مع مكتب موثق في DHA كراتشي.',
      zoomBtn: 'عرض بالحجم الكامل',
      certBadge: 'ممثل معتمد',
      certTitle: 'شهادة التفويض الرسمية',
      certDesc:
        'ممثل مبيعات معتمد لتأمين المركبات ضد الغير لدى الجمعية التعاونية للتأمين في باكستان المحدودة (2024 – 2026).',
      cardBadge: 'بطاقة العمل الرسمية',
      cardTitle: 'ملک موتورز للتأمين — بطاقة المكتب',
      cardDesc:
        'محل رقم 1، مبنى C-5/E، سنسيت لين 2، المرحلة الثانية، DHA كراتشي (MDL No. 00095).',
    },
    location: {
      eyebrow: 'زر مكتبنا',
      title: 'موقعنا على خرائط جوجل',
      subtitle:
        'تفضل بزيارة مكتبنا في DHA المرحلة الثانية، كراتشي مع الملف الأصلي والمستندات.',
      officeBadge: 'DHA المرحلة الثانية، كراتشي',
      addressLabel: 'عنوان المكتب',
      hoursLabel: 'ساعات العمل',
      phoneLabel: 'الهاتف / واتساب',
      directionsBtn: 'افتح الاتجاهات المباشرة في خرائط جوجل',
    },
    pricing: {
      eyebrow: 'أسعار شفافة',
      title: 'رسوم خدمة عادلة ومناسبة',
      subtitle:
        'أسعار واضحة دون أي رسوم خفية. أحضر ملف المركبة لنعطيك السعر المناسب بعد الفحص.',
      noteTitle: 'ملاحظة هامة حول الضرائب:',
      noteBody:
        'الضرائب الحكومية ورسوم المرور الرسمية غير مشمولة في رسوم خدمتنا. رسومنا دائماً عادلة ومناسبة.',
      cards: [
        {
          badge: 'سعر ثابت',
          title: 'التحقق البيومتري للبائع والمشتري',
          price: '300 روبية',
          priceNote: 'للبائع والمشتري معاً',
          desc: 'إتمام التحقق البيومتري لكل من البائع والمشتري بسعر ثابت ومناسب جداً.',
          points: [
            'يشمل بصمة البائع والمشتري معاً',
            'يلزم الهوية الأصلية ورقم الجوال',
            'إجراء سريع ومريح',
          ],
          cta: 'احجز عبر واتساب',
          whatsappTopic: 'Seller & Purchaser Biometric (300 PKR)',
        },
        {
          badge: 'بعد فحص الملف',
          title: 'نقل ملكية الملف باسمك',
          price: 'بعد فحص الملف',
          priceNote: 'بدون الضريبة',
          desc: 'لتحويل الملف باسمك يجب إحضار الملف الأصلي، وبعد معاينته نحدد لك سعراً مناسباً (بدون الضريبة).',
          points: [
            'يجب إحضار الملف الأصلي والبطاقة الذكية',
            'رسوم مناسبة بعد فحص الملف',
            'الضرائب الحكومية غير مشمولة في السعر',
            'مسؤولية كاملة وتجديد غلاف الملف',
          ],
          cta: 'استفسر عبر واتساب',
          whatsappTopic: 'Vehicle File Ownership Change',
        },
        {
          badge: 'أسعار مناسبة',
          title: 'تأمين ضد الغير، التصاريح والضريبة',
          price: 'رسوم مناسبة',
          priceNote: 'بدون الضريبة',
          desc: 'رسوم خدمة ميسّرة لتأمين ضد الغير، التسجيل الجديد، نقل الدراجات، التصاريح، والضريبة الإلكترونية.',
          points: [
            'رسوم خدمة عادلة وواضحة',
            'إنجاز سريع دون انتظار طويل',
            'سداد فواتير الضريبة الرسمية بشفافية',
          ],
          cta: 'اسأل عن السعر عبر واتساب',
          whatsappTopic: 'Insurance, Permit or Online Tax',
        },
      ],
    },
  },
};
