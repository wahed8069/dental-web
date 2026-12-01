// DEMO Dental Studio - Structured Location Configuration Data
const LOCATIONS_DATA = {
  edakkara: {
    id: 'edakkara',
    name: 'Edakkara Studio',
    tagline: 'Primary Flagship Studio',
    badge: 'Primary Flagship',
    pageTitle: 'Edakkara Studio | DEMO Dental Studio - Primary Flagship',
    metaDesc: 'Visit DEMO Dental Studio Edakkara — our flagship practice offering comprehensive family dentistry, advanced 3D cone-beam diagnostics, and relaxed dental care in Kerala.',
    hero: {
      eyebrow: 'Primary Flagship Studio · Edakkara',
      title: 'Considered care.<br>A brighter <em>smile.</em>',
      description: 'Welcome to our primary flagship dental practice in Edakkara. Designed with calm interiors, advanced 3D digital imaging, and unhurried consultations tailored for your entire family.',
      primaryCta: 'Book at Edakkara ↗',
      primaryCtaHref: 'contact.html?branch=edakkara',
      secondaryCta: 'Explore Edakkara Studio ↓',
      secondaryCtaHref: '#locations',
      image: 'assets/hero_dentist.jpg',
      imageAlt: 'Bright and modern operatory suite at Edakkara Flagship Studio',
      caption: 'Edakkara Flagship · Modern operatory & 3D diagnostics suite',
      badgeTop: {
        icon: '✧',
        title: 'Flagship Practice',
        subtitle: 'Example Lane · 679331'
      },
      badgeBottom: {
        icon: '★',
        title: '4.9 / 5.0 Rating',
        subtitle: 'Over 1,200+ Calm Visits'
      }
    },
    strip: [
      '✧ &nbsp; EDAKKARA PRIMARY FLAGSHIP STUDIO',
      '✧ &nbsp; COMPREHENSIVE FAMILY DENTISTRY',
      '✧ &nbsp; LOW-RADIATION 3D CONE-BEAM DIAGNOSTICS'
    ],
    spotlight: {
      eyebrow: 'About Edakkara Studio',
      title: 'Our Flagship Space.<br><em>Built around your peace of mind.</em>',
      lead: 'As DEMO Dental Studio’s primary flagship, our Edakkara practice sets the benchmark for gentle, clinical excellence across the Malappuram region.',
      description: 'Equipped with hospital-grade sterilization protocols, low-radiation 3D radiovisiography, and private consult suites, Edakkara is designed from the ground up to dismantle dental apprehension.',
      address: 'Demo Studio, Example Lane, Edakkara, Malappuram, Kerala 679331',
      hours: 'Monday – Saturday · 9:00 AM – 7:00 PM (Emergency care on call)',
      phone: '+91 79070 77376',
      phoneRaw: '+917907077376',
      email: 'edakkara@demo.example',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Edakkara,+Kerala+679331',
      mapEmbed: 'https://www.google.com/maps?q=Edakkara,+Kerala+679331&output=embed',
      features: [
        {
          icon: '✦',
          title: '3D Cutaway & Cone-Beam CT',
          desc: 'Ultra-low-radiation digital diagnostics for precise root, canal, and nerve anatomy mapping.'
        },
        {
          icon: '✦',
          title: 'Endodontic Care Suite',
          desc: 'Gentle single-visit rotary root canal therapy utilizing electronic apex locators.'
        },
        {
          icon: '✦',
          title: 'Family & Paediatric Lounge',
          desc: 'Quiet recovery lounge and dedicated stress-free visit protocols for children and seniors.'
        }
      ]
    },
    gallery: [
      {
        src: 'assets/hero_dentist.jpg',
        alt: 'Edakkara Main Treatment Operatory',
        title: 'Main Operatory Suite',
        tag: 'Flagship Treatment'
      },
      {
        src: 'assets/clinic_treatment.jpg',
        alt: 'Edakkara 3D Digital Imaging Suite',
        title: '3D Diagnostics & Planning',
        tag: 'Precision Technology'
      },
      {
        src: 'assets/clinic_lounge.jpg',
        alt: 'Edakkara Reception & Quiet Lounge',
        title: 'Patient Welcome Lounge',
        tag: 'Calm Environment'
      }
    ],
    experience: {
      image: 'assets/dentist_examining.jpg',
      imageAlt: 'Clinician examining patient with precision optical loupes in Edakkara',
      eyebrow: 'Edakkara Studio Experience',
      title: 'Serene spaces.<br><em>Unhurried consultations.</em>',
      description: 'Our Edakkara flagship is created from first principles to ease dental anxiety. Enjoy acoustic isolation, organic refreshments, and clinical evaluations that move entirely at your pace.',
      linkText: 'Plan your visit to Edakkara ↗',
      linkHref: 'contact.html?branch=edakkara'
    }
  },

  nilambur: {
    id: 'nilambur',
    name: 'Nilambur Centre',
    tagline: 'Smile Aesthetics & Clear Aligners',
    badge: 'Smile Aesthetics Hub',
    pageTitle: 'Nilambur Centre | DEMO Dental Studio - Smile Aesthetics',
    metaDesc: 'Discover bespoke smile design, invisible clear aligners, and aesthetic dentistry at DEMO Dental Studio Nilambur Centre in Malappuram, Kerala.',
    hero: {
      eyebrow: 'Smile Aesthetics Hub · Nilambur',
      title: 'A subtle touch.<br>A confident <em>smile.</em>',
      description: 'Welcome to Nilambur Centre — our dedicated boutique studio for clear aligner simulations, bespoke porcelain veneers, and gentle aesthetic brightening right in the town centre.',
      primaryCta: 'Book at Nilambur ↗',
      primaryCtaHref: 'contact.html?branch=nilambur',
      secondaryCta: 'Explore Nilambur Centre ↓',
      secondaryCtaHref: '#locations',
      image: 'assets/hero_smile.jpg',
      imageAlt: 'Smiling patient experiencing aesthetic dental care at Nilambur Centre',
      caption: 'Nilambur Centre · Clear aligner & smile aesthetics suite',
      badgeTop: {
        icon: '✧',
        title: 'Smile Design Hub',
        subtitle: 'College Road · 679329'
      },
      badgeBottom: {
        icon: '★',
        title: '4.9 / 5.0 Rating',
        subtitle: '850+ Clear Aligner Cases'
      }
    },
    strip: [
      '✧ &nbsp; NILAMBUR SMILE AESTHETICS CENTRE',
      '✧ &nbsp; DISCREET CLEAR ALIGNER 3D SIMULATIONS',
      '✧ &nbsp; ENAMEL-SAFE BRIGHTENING & PORCELAIN VENEERS'
    ],
    spotlight: {
      eyebrow: 'About Nilambur Centre',
      title: 'Smile Aesthetics Hub.<br><em>Where natural confidence takes shape.</em>',
      lead: 'Centrally located on College Road in Nilambur, this practice is specifically curated for modern cosmetic and orthodontic transformations.',
      description: 'We believe cosmetic dentistry should enhance your innate smile, not overwrite it. Utilizing 3D intraoral optical scanning and photographic smile analysis, we preview and tailor every millimeter before treatment begins.',
      address: 'Main Town Square, College Road, Nilambur, Malappuram, Kerala 679329',
      hours: 'Monday – Saturday · 9:30 AM – 6:30 PM (Evening appointments available)',
      phone: "+91 79070 77376",
      phoneRaw: "+917907077376",
      email: 'nilambur@demo.example',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Nilambur,+Kerala+679329',
      mapEmbed: 'https://www.google.com/maps?q=Nilambur,+Kerala+679329&output=embed',
      features: [
        {
          icon: '✦',
          title: 'Intraoral 3D Digital Scans',
          desc: 'No gooey impression trays. High-speed optical scanning visualizes your projected alignment in real time.'
        },
        {
          icon: '✦',
          title: 'Gentle LED Enamel Brightening',
          desc: 'Supervised in-chair teeth whitening formulated with desensitizing minerals for zero post-treatment sensitivity.'
        },
        {
          icon: '✦',
          title: 'Handcrafted Porcelain Veneers',
          desc: 'Ultra-thin ceramic veneers engineered to match natural tooth translucency and light refraction.'
        }
      ]
    },
    gallery: [
      {
        src: 'assets/aligners_clean.jpg',
        alt: 'Nilambur Clear Aligner Orthodontics',
        title: 'Clear Aligner Orthodontics',
        tag: 'Orthodontic Studio'
      },
      {
        src: 'assets/patient_smile.jpg',
        alt: 'Nilambur Smile Design Consultation',
        title: 'Smile Design Consultation',
        tag: 'Cosmetic Dentistry'
      },
      {
        src: 'assets/clinic_interior.jpg',
        alt: 'Nilambur Modern Aesthetic Operatory',
        title: 'Aesthetic Treatment Bay',
        tag: 'Modern Clinic'
      }
    ],
    experience: {
      image: 'assets/care_smile.jpg',
      imageAlt: 'Dentist discussing clear aligner simulation with patient in Nilambur',
      eyebrow: 'Nilambur Consultation Experience',
      title: 'Visualize your outcome.<br><em>Before treatment starts.</em>',
      description: 'We believe you should see your future smile before making any commitments. Our digital smile mockups allow you to review shape, shade, and alignment with complete transparency.',
      linkText: 'Book an aesthetic scan in Nilambur ↗',
      linkHref: 'contact.html?branch=nilambur'
    }
  },

  perinthalmanna: {
    id: 'perinthalmanna',
    name: 'Perinthalmanna Suite',
    tagline: 'Restorative & Dental Implants',
    badge: 'Restorative & Implant Suite',
    pageTitle: 'Perinthalmanna Suite | DEMO Dental Studio - Restorative & Implants',
    metaDesc: 'Precision dental implants, surgical prosthodontics, and full-mouth rehabilitation at DEMO Dental Studio Perinthalmanna Suite in Kerala.',
    hero: {
      eyebrow: 'Restorative & Implant Suite · Perinthalmanna',
      title: 'Strong foundations.<br>Lasting <em>health.</em>',
      description: 'Welcome to our Perinthalmanna Suite — our specialized surgical and restorative centre for computer-guided dental implants, durable zirconia crowns, and full-mouth rehabilitation.',
      primaryCta: 'Book at Perinthalmanna ↗',
      primaryCtaHref: 'contact.html?branch=perinthalmanna',
      secondaryCta: 'Explore Perinthalmanna Suite ↓',
      secondaryCtaHref: '#locations',
      image: 'assets/dentist_patient_care.jpg',
      imageAlt: 'Restorative consultation and implant planning in Perinthalmanna',
      caption: 'Perinthalmanna Suite · Guided implantology and reconstructive care',
      badgeTop: {
        icon: '✧',
        title: 'Implant Centre',
        subtitle: 'Calicut Road · 679322'
      },
      badgeBottom: {
        icon: '★',
        title: '4.9 / 5.0 Rating',
        subtitle: '98.8% Implant Success Rate'
      }
    },
    strip: [
      '✧ &nbsp; PERINTHALMANNA RESTORATIVE & IMPLANT SUITE',
      '✧ &nbsp; COMPUTER-GUIDED 3D SURGICAL IMPLANTOLOGY',
      '✧ &nbsp; METAL-FREE BIOCOMPATIBLE ZIRCONIA RESTORATIONS'
    ],
    spotlight: {
      eyebrow: 'About Perinthalmanna Suite',
      title: 'Restorative & Implant Centre.<br><em>Rebuilding complete function and confidence.</em>',
      lead: 'Situated on Calicut Road near the bypass junction in Perinthalmanna, this practice is engineered specifically for complex rehabilitations and surgical implantology.',
      description: 'Whether replacing a single lost tooth or reconstructing full dental arches, our Perinthalmanna clinicians employ computer-guided surgical stents and premium medical-grade titanium and zirconia implants for maximum longevity.',
      address: 'Calicut Road, Near Bypass Junction, Perinthalmanna, Malappuram, Kerala 679322',
      hours: 'Monday – Saturday · 9:00 AM – 7:00 PM (Surgical consults by appointment)',
      phone: "+91 79070 77376",
      phoneRaw: "+917907077376",
      email: 'pmanna@demo.example',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Perinthalmanna,+Kerala+679322',
      mapEmbed: 'https://www.google.com/maps?q=Perinthalmanna,+Kerala+679322&output=embed',
      features: [
        {
          icon: '✦',
          title: 'Guided 3D Implant Placement',
          desc: 'Precision surgical guides derived from 3D CT scans ensure optimal depth, angle, and minimal recovery time.'
        },
        {
          icon: '✦',
          title: 'Monolithic Zirconia Crowns',
          desc: 'High-strength, aesthetic crowns crafted without dark metal margins for lifetime bite integrity.'
        },
        {
          icon: '✦',
          title: 'Full-Arch Restorations',
          desc: 'Fixed hybrid bridges and comprehensive bite reconstruction for patients with extensive tooth wear or loss.'
        }
      ]
    },
    gallery: [
      {
        src: 'assets/consultation_room.jpg',
        alt: 'Perinthalmanna Surgical Consultation Suite',
        title: 'Implant Consultation Suite',
        tag: 'Surgical Planning'
      },
      {
        src: 'assets/dental_chair_modern.jpg',
        alt: 'Perinthalmanna Advanced Operatory',
        title: 'Advanced Surgical Operatory',
        tag: 'Sterile Operatory'
      },
      {
        src: 'assets/doctor_consult.jpg',
        alt: 'Perinthalmanna Prosthodontic Clinical Review',
        title: 'Prosthodontic Case Review',
        tag: 'Clinical Team'
      }
    ],
    experience: {
      image: 'assets/clinic_treatment.jpg',
      imageAlt: 'Restorative clinical review and treatment discussion in Perinthalmanna',
      eyebrow: 'Perinthalmanna Treatment Philosophy',
      title: 'Permanent restoration.<br><em>Engineered to feel completely natural.</em>',
      description: 'Missing or broken teeth affect daily nutrition, speech, and self-confidence. Our restorative specialists focus on restoring biological harmony so your smile feels as natural as your own teeth.',
      linkText: 'Schedule an implant consultation in Perinthalmanna ↗',
      linkHref: 'contact.html?branch=perinthalmanna'
    }
  }
};
