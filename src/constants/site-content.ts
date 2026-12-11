export const SITE_CONTENT_KEYS = [
  "home",
  "tnc",
  "package_terms",
  "purchase_terms",
] as const;

export type SiteContentKey = (typeof SITE_CONTENT_KEYS)[number];

export const SITE_CONTENT_LABELS: Record<SiteContentKey, string> = {
  home: "Landing Page",
  tnc: "Terms & Conditions",
  package_terms: "Package Terms",
  purchase_terms: "Purchase Terms",
};

export interface LinkContent {
  label: string;
  href: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    lead: string;
    primaryCta: LinkContent;
    locationsCta: LinkContent;
    pricingCta: LinkContent;
  };
  classes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; tag: string }[];
    more: {
      title: string;
      description: string;
      linkLabel: string;
      linkHref: string;
    };
    footnote: {
      before: string;
      strong: string;
      after: string;
      linkLabel: string;
      linkHref: string;
      tail: string;
    };
  };
  workshops: {
    eyebrow: string;
    title: string;
    body: string;
    cta: LinkContent;
  };
  training: {
    eyebrow: string;
    title: string;
    body: string;
    partner: string;
    card: {
      kicker: string;
      value: string;
      body: string;
      cta: LinkContent;
    };
  };
  locations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      name: string;
      image: string;
      address: string;
      note: string;
      mapsLabel: string;
      mapsUrl: string;
      whatsappLabel: string;
      whatsappUrl: string;
      instagramLabel: string;
      instagramUrl: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rows: { name: string; price: string; meta: string }[];
    note: string;
    highlights: {
      eyebrow: string;
      title: string;
      bullets: string[];
      packages: { label: string; amount: string }[];
      fine: string;
    }[];
    termsLabel: string;
    termsLinkLabel: string;
  };
  shop: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    imageAlt: string;
    onlineCta: LinkContent;
    instagramCta: LinkContent;
  };
}

export interface ParagraphsContent {
  paragraphs: string[];
}

export interface TncContent extends ParagraphsContent {
  intro: string;
}

export const HOME_CONTENT_DEFAULT: HomeContent = {
  hero: {
    eyebrow: "Pondok Labu · Kemang",
    title: "Breathe to",
    titleEmphasis: "make space.",
    lead:
      "A single breath at Sehela brings you the space you need — to tune in with your body, to sit with your thoughts, or simply to focus on your day.",
    primaryCta: { label: "Book a Class", href: "/book" },
    locationsCta: { label: "View Locations", href: "#locations" },
    pricingCta: { label: "Price List", href: "#pricing" },
  },
  classes: {
    eyebrow: "Find Your Class",
    title: "A style for every body",
    subtitle: "There's a class paced for exactly where you are.",
    items: [
      {
        title: "Hatha Yoga",
        description:
          "Slow, deliberate, and rooted — a steady class for building a strong foundation and calming the mind.",
        tag: "",
      },
      {
        title: "Vinyasa Flow",
        description: "Breath-linked movement that builds heat, rhythm, and focus.",
        tag: "",
      },
      {
        title: "Power Yoga",
        description:
          "A stronger, faster-paced practice to build heat, strength, and a serious sweat.",
        tag: "",
      },
      {
        title: "Basic Yoga",
        description:
          "No experience needed — just curiosity and an open mat. Perfect if you're new to yoga.",
        tag: "New to Yoga",
      },
      {
        title: "Yoga for 50s+",
        description:
          "Gentle, chair-supported movement with props for comfort — built for strength, balance, and ease.",
        tag: "",
      },
      {
        title: "Prenatal Yoga",
        description: "A safe, nurturing practice supportive through every trimester.",
        tag: "",
      },
    ],
    more: {
      title: "+ Many more to explore",
      description:
        "Meditation, sound healing, reiki, access bar, and guest-led sessions rotate in regularly.",
      linkLabel: "See full schedule & book →",
      linkHref: "/book",
    },
    footnote: {
      before: "Have questions about the schedule?",
      strong: "Message us on WhatsApp",
      after: "— full booking is on our",
      linkLabel: "booking site",
      linkHref: "/book",
      tail: ".",
    },
  },
  workshops: {
    eyebrow: "Beyond the Mat",
    title: "Special classes & workshops, occasionally",
    body:
      "From restorative evenings to alignment intensives, sound healing, and masterclasses — sometimes in-studio, sometimes off-site with guest teachers.",
    cta: {
      label: "Follow @sehelaspace",
      href: "https://instagram.com/sehelaspace",
    },
  },
  training: {
    eyebrow: "Deepen Your Practice",
    title: "Yoga Teacher Training",
    body:
      "In collaboration with One Song Yoga School, led by Denise Payne, Sehela Space hosts a teacher training program for practitioners ready to take their practice further — whether to teach, or simply to go deeper.",
    partner: "In partnership with One Song Yoga School",
    card: {
      kicker: "Program Details",
      value: "Full curriculum & enrollment",
      body:
        "Dates, curriculum, pricing, and application details for the current teacher training cohort are all listed on our website.",
      cta: { label: "Visit sehelaspace.com", href: "https://sehelaspace.com" },
    },
  },
  locations: {
    eyebrow: "Two Studios, One Practice",
    title: "Find us in South Jakarta",
    subtitle: "Every class package works across both studios.",
    items: [
      {
        name: "Pondok Labu",
        image: "/assets/home-page/pd-labu.jpg",
        address:
          "Jl. Pd. Labu 1 No.8b, RT.3/RW.7, Pd. Labu, Kec. Cilandak, Kota Jakarta Selatan, DKI Jakarta 12450",
        note: "",
        mapsLabel: "View on Google Maps",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Jl.+Pd.+Labu+1+No.8b+RT.3%2FRW.7+Pd.+Labu+Kec.+Cilandak+Kota+Jakarta+Selatan+12450",
        whatsappLabel: "WhatsApp",
        whatsappUrl: "https://wa.me/62811149688",
        instagramLabel: "@sehelaspace",
        instagramUrl: "https://instagram.com/sehelaspace",
      },
      {
        name: "Kemang",
        image: "/assets/home-page/kemang-studio.jpeg",
        address:
          "Jl. Kemang Timur No.76, RT.11/RW.3, Bangka, Kec. Mampang Prpt., Kota Jakarta Selatan, DKI Jakarta 12730",
        note: "Inside East Kemang Padel Club",
        mapsLabel: "View on Google Maps",
        mapsUrl: "https://maps.app.goo.gl/SX57BgC1eyAoq4wB6?g_st=ic",
        whatsappLabel: "WhatsApp",
        whatsappUrl: "https://wa.me/6281110002826",
        instagramLabel: "@sehelaspace",
        instagramUrl: "https://instagram.com/sehelaspace",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Practice at your own pace",
    subtitle: "Every class package can be used at both studios.",
    rows: [
      {
        name: "Regular Class — 1 Session",
        price: "Rp150K",
        meta: "Drop-in",
      },
      {
        name: "Package — 3 Sessions",
        price: "Rp330K",
        meta: "First-timer only · 1 person · 30 days from first class",
      },
      {
        name: "Package — 5 Sessions",
        price: "Rp675K",
        meta: "1 person · 30 days from first class",
      },
      {
        name: "Package — 10 Sessions",
        price: "Rp1.200K",
        meta: "1 person · 60 days from first class",
      },
      {
        name: "Package — 20 Sessions",
        price: "Rp2.100K*",
        meta: "*Shareable between 2 people · 60 days from first class",
      },
      {
        name: "Package — 30 Sessions",
        price: "Rp2.940K*",
        meta: "*Shareable between 2 people · 60 days from first class",
      },
    ],
    note:
      "Packages must be **activated within 30 days of purchase**. If no class is booked by then, the package will be **activated automatically**. Validity starts from your first class or the auto-activation date, whichever comes first.",
    highlights: [
      {
        eyebrow: "Special Program",
        title: "Yoga for 50s+",
        bullets: [
          "Chair-supported movements",
          "Yoga blocks & straps",
          "Props for comfort & support",
        ],
        packages: [
          { label: "2-Class Package", amount: "Rp300K" },
          { label: "4-Class Package", amount: "Rp500K" },
        ],
        fine:
          "No drop-in available. Must be used within 30 days of purchase. Once activated, the expiry countdown shown above begins on the date of your first class.",
      },
      {
        eyebrow: "Special Program",
        title: "Prenatal Yoga",
        bullets: [],
        packages: [
          { label: "1 Session", amount: "Rp190K" },
          { label: "4-Class Package", amount: "Rp680K" },
        ],
        fine:
          "Must be used within 30 days of purchase. Once activated, the expiry countdown shown above begins on the date of your first class.",
      },
    ],
    termsLabel: "View Terms & Conditions",
    termsLinkLabel: "Read full Terms & Conditions →",
  },
  shop: {
    eyebrow: "Sehela Shop",
    title: "Merch, mats & more",
    body:
      "Beyond classes, we carry Sehela Space merchandise alongside a curated selection of other yoga and wellness brands. Shop in-studio, or order online and pick up at either location.",
    image: "/assets/home-page/shop-thumbnail.jpeg",
    imageAlt: "home-page-thumbnail",
    onlineCta: { label: "Shop Online", href: "/shop" },
    instagramCta: {
      label: "Via Instagram",
      href: "https://instagram.com/sehelaspace",
    },
  },
};

export const PACKAGE_TERMS_DEFAULT: string[] = [
  "All sessions and packages must be used within 30 days of the purchase date.",
  "The package expiry date cannot be extended for any reason.",
  "Packages are non-transferable and cannot be assigned to another person.",
  "For shareable packages, the names of both customers and the class credit allocated to each must be provided at the time of purchase.",
  "The expiry countdown starts from the first class attended by the customer (normal package) or by either customer (shared package).",
  "The 3-class first-timer package is only available for individuals who have never attended a class at Sehela Space studios.",
  "Customers may purchase a new package within 30 days of the previous package's expiry to qualify for rollover; any remaining credit will be combined with the new package's credit and share its expiry date.",
  "If a new package isn't purchased within 30 days of the previous package's expiry, any remaining credit will expire and cannot be rolled over.",
];

export const PURCHASE_TERMS_DEFAULT: string[] = [
  "All bookings and purchases must be paid in full at the time of booking and are non-refundable.",
  "For regular classes, cancellations made at least 6 hours before the class are converted into Sehela Space credit. Workshops, special classes, and other non-regular classes are not eligible for credit or rescheduling.",
  "Cancellations within 6 hours and no-shows are forfeited. Regular classes may be rescheduled for a fee (see T&C below).",
  "Sehela Space credit cannot be redeemed for cash and is valid only for eligible future bookings.",
];

export const TNC_DEFAULT: string[] = [
  "Seluruh ketentuan dalam dokumen ini terkait dengan keikutsertaan Saya pada kegiatan yang diselenggarakan oleh PT Ruang Bugar Sehela atau yang selanjutnya disebut sebagai “Sehela Space”.",
  "Saya mengerti dan setuju bahwa Saya diharapkan tiba di studio 10 menit sebelum jadwal kelas dimulai. Saya mengerti bahwa peserta yang datang terlambat lebih dari 10 menit setelah kelas dimulai, tidak dapat memasuki ruangan kelas dan pembayaran atas kelas tersebut tidak dapat dikembalikan (kredit kelas dianggap hangus).",
  "Saya mengerti dan setuju bahwa penjadwalan kembali atau reschedule kelas hanya dapat dilakukan 6 jam sebelum kelas dimulai, pembatalan keikutsertaan dalam waktu 6 jam dikenakan biaya penjadwalan kembali (reschedule fee) sebesar 75l untuk kelas yoga dan 95k untuk kelas prenatal yoga.",
  "Saya mengerti dan setuju bahwa biaya penjadwalan kembali (reschedule fee) tidak dapat digunakan untuk workshop, special class dan non regular class lainnya.",
  "Saya mengerti dan setuju bahwa apabila terdapat cidera dan/atau kondisi kesehatan yang harus diperhatikan, termasuk namun tidak terbatas pada cidera otot, cidera tulang, kehamilan, jahitan operasi, maka Saya wajib untuk memberitahukan sebelumnya kepada tim Sehela Space, termasuk namun tidak terbatas pada guru dan pegawai administrasi Sehela Space atas kondisi Saya secara lengkap dan memastikan bahwa Saya telah mendapatkan persetujuan dari dokter Saya untuk dapat ikutserta dalam kelas Sehela Space.",
  "Dengan ini Saya melepaskan dan/atau mengesampingkan Sehela Space dan/atau guru dan/atau pegawai dan/atau pemilik dari Sehela Space, secara masing-masing dan/atau bersama-sama, atas tuntutan apapun yang mungkin diajukan sebagai akibat dari keikutsertaan Saya atas kegiatan yang diselenggarakan oleh Sehela Space.",
  "Saya mengakui dan setuju bahwa Sehela Space, guru dan/atau pegawai Sehela Space bukan tenaga medis professional dan tidak dapat memberikan nasihat atas kondisi kesehatan Saya.",
  "Saya mengakui dan menyetujui bahwa terdapat resiko fisik yang mungkin terlibat dalam pelaksanaan kelas dan Saya tidak memiliki kondisi medis yang dapat menghalangi keikutsertaan Saya atas kegiatan di Sehela Space dan untuk itu, Saya bertanggung jawab secara penuh atas resiko dan/atau atau cidera yang dapat timbul setelah mengikuti kegiatan di Sehela Space.",
  "Saya mengakui dan menyetujui untuk menjaga barang bawaan Saya saat berada di Sehela Space. Sehela Space tidak bertanggung jawab atas kehilangan atau kerusakan atas barang Saya.",
  "Dalam hal terdapat barang yang tertinggal di Sehela Space, maka barang tersebut hanya akan disimpan selama 2 (dua) minggu. Dalam hal barang tersebut tidak diklaim oleh siapapun, maka Sehela Space memiliki hak untuk membuang atau mendonasikan barang tersebut.",
  "⁠Sisa kredit dari paket terakhir dapat di-rollover apabila pelanggan membeli paket baru paling lambat 30 (tiga puluh) hari setelah masa berlaku paket sebelumnya berakhir. Apabila paket baru tidak dibeli dalam jangka waktu tersebut, sisa kredit dinyatakan hangus.",
  "Kredit hasil rollover akan digabungkan dengan kredit paket baru dan memiliki tanggal kedaluwarsa yang sama, yang dihitung sejak hari pertama kredit digunakan. Rollover hanya berlaku untuk satu paket terakhir.",
  "Saya mengerti dan menyetujui bahwa Sehela Space dapat melakukan dokumentasi, termasuk namun tidak terbatas pada foto, video dan/atau dokumentasi lainnya atas kegiatan yang berada di Sehela Space serta menggunakan dokumentasi tersebut di social media.",
  "Sehela Space memiliki hak untuk merubah Syarat dan Ketentuan ini dari waktu ke waktu atas kebijakannya sendiri.",
];

export const SITE_CONTENT_TERMS_KEYS = [
  "tnc",
  "package_terms",
  "purchase_terms",
] as const;

export const TNC_CONTENT_DEFAULT: TncContent = {
  intro:
    "Dengan mengikuti kegiatan di Sehela Space, Anda menyetujui seluruh ketentuan di bawah ini. Jika Anda mendaftar untuk orang lain, pastikan mereka juga telah membaca dan menyetujuinya.",
  paragraphs: TNC_DEFAULT,
};

export const PACKAGE_TERMS_CONTENT_DEFAULT: ParagraphsContent = {
  paragraphs: PACKAGE_TERMS_DEFAULT,
};

export const PURCHASE_TERMS_CONTENT_DEFAULT: ParagraphsContent = {
  paragraphs: PURCHASE_TERMS_DEFAULT,
};

export const SITE_CONTENT_DEFAULTS: Record<SiteContentKey, unknown> = {
  home: HOME_CONTENT_DEFAULT,
  tnc: TNC_CONTENT_DEFAULT,
  package_terms: PACKAGE_TERMS_CONTENT_DEFAULT,
  purchase_terms: PURCHASE_TERMS_CONTENT_DEFAULT,
};
