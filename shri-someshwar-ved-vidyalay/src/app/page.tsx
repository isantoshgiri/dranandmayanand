"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  BedDouble,
  BookOpen,
  Camera,
  Clock,
  Drama,
  Flame,
  Globe,
  Heart,
  Languages,
  Library,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Phone,
  Play,
  Scroll,
  Share2,
  Sparkles,
  Sun,
  Users,
  Utensils,
  X,
} from "lucide-react";

/* =========================================================
   EASY-TO-EDIT SITE CONFIGURATION
   ---------------------------------------------------------
   Nothing below is invented. Fill these in when you have the
   real details / photographs.
   ========================================================= */

const LOGO_SRC = "/logo.png"; // original logo, used unmodified

// Hero photograph. If the file is missing, a neutral fallback is shown.
const HERO_IMAGE = "/images/gurukul-hero.jpg";

const CONTACT = {
  phone: "08120793586",
  whatsapp: "", // WhatsApp नंबर confirm होने पर भरेंगे
  email: "contact@shrisomeshwarvedvidyalay.org",
  address:
    "परशुराम मंदिर, नीलगंगा रोड, नानाखेड़ा, चाणक्यपुरी, सार्थक नगर, उज्जैन, मध्य प्रदेश 456010",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.1791384464473!2d75.7835643!3d23.1636611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396375a7a25cef11%3A0xe7a4d7cc77d0315c!2sShri%20Someshwar%20Ved%20Vidyalaya%20-%20Ujjain%20Gurukul!5e0!3m2!1sen!2sin!4v1795885332225!5m2!1sen!2sin",
};

type GalleryItem = {
  src: string | null; // set to "/images/xyz.jpg" once the file exists
  type: "image" | "video";
  labelIndex: number; // index into content.gallery.labels
  span?: "wide" | "tall";
};

const GALLERY_ITEMS: GalleryItem[] = [
  { src: null, type: "image", labelIndex: 0, span: "wide" },
  { src: null, type: "image", labelIndex: 1 },
  { src: null, type: "video", labelIndex: 2, span: "tall" },
  { src: null, type: "image", labelIndex: 3 },
  { src: null, type: "image", labelIndex: 4, span: "wide" },
  { src: null, type: "image", labelIndex: 5 },
];

// Activity photographs, same order as content.activities.items
const ACTIVITY_IMAGES: (string | null)[] = [null, null, null, null];

/* =========================================================
   BILINGUAL CONTENT
   ========================================================= */

const content = {
  hi: {
    htmlLang: "hi",
    brandName: "श्री सोमेश्वर वेद विद्यालय",
    brandPlace: "उज्जैन, मध्य प्रदेश",
    mainNav: "मुख्य नेविगेशन",
    mobileNav: "मोबाइल नेविगेशन",
    nav: {
      home: "होम",
      about: "परिचय",
      education: "शिक्षा",
      gurukul: "गुरुकुल जीवन",
      activities: "गतिविधियां",
      gallery: "गैलरी",
      contact: "संपर्क",
    },
    donate: "दान करें",
    openMenu: "मेनू खोलें",
    closeMenu: "मेनू बंद करें",
    langLabel: "भाषा चुनें",
    hero: {
      badge: "वैदिक ज्ञान की पावन परंपरा",
      line1: "ज्ञान की ज्योति से",
      line2: "संस्कारों का निर्माण",
      shloka: "विद्या ददाति विनयम्।",
      shlokaMeaning: "विद्या से विनम्रता प्राप्त होती है।",
      desc: "भारतीय संस्कृति, वैदिक शिक्षा एवं गुरु-शिष्य परंपरा के माध्यम से विद्यार्थियों का सर्वांगीण विकास।",
      cta1: "हमारा गुरुकुल जानें",
      cta2: "गैलरी देखें",
      imageAlt: "श्री सोमेश्वर वेद विद्यालय के गुरुकुल का दृश्य",
      imageNote: "यहाँ गुरुकुल की वास्तविक तस्वीर जोड़ें",
    },
    about: {
      eyebrow: "हमारा परिचय",
      line1: "शिक्षा केवल ज्ञान नहीं,",
      line2: "जीवन निर्माण का आधार है।",
      intro:
        "श्री सोमेश्वर वेद विद्यालय, उज्जैन एक वैदिक शिक्षण संस्थान है, जहाँ विद्यार्थियों को भारतीय ज्ञान परंपरा, वेद अध्ययन और संस्कारों की शिक्षा दी जाती है। यहाँ अध्ययन के साथ-साथ अनुशासन, सेवा और आध्यात्मिक मूल्यों का भी विकास किया जाता है।",
      quote: "सा विद्या या विमुक्तये।",
      quoteMeaning: "विद्या वही है जो मुक्ति की ओर ले जाए।",
      points: [
        {
          title: "हमारा लक्ष्य",
          text: "वेद एवं शास्त्रों की परंपरा को जीवित रखते हुए ऐसे विद्यार्थी तैयार करना जो ज्ञानवान, संस्कारी और चरित्रवान हों।",
        },
        {
          title: "हमारी दृष्टि",
          text: "एक ऐसा समाज, जहाँ वैदिक ज्ञान का सम्मान हो और उसे अगली पीढ़ी तक श्रद्धा के साथ पहुँचाया जाए।",
        },
        {
          title: "भारतीय शिक्षा दर्शन",
          text: "शिक्षा केवल जानकारी नहीं, बल्कि मन, वाणी और आचरण का संस्कार है। यही हमारी परंपरा का मूल भाव है।",
        },
        {
          title: "गुरु-शिष्य परंपरा",
          text: "गुरु के सान्निध्य में श्रवण, मनन और अभ्यास के माध्यम से ज्ञान का सहज हस्तांतरण।",
        },
      ],
    },
    education: {
      eyebrow: "वैदिक शिक्षा",
      title: "परंपरागत विषयों की गहन शिक्षा",
      intro:
        "विद्यार्थियों को वैदिक परंपरा के मूल विषयों का क्रमबद्ध एवं अनुशासित अध्ययन कराया जाता है।",
      items: [
        {
          title: "वेद अध्ययन",
          desc: "वेदों का शुद्ध उच्चारण, स्वर एवं पाठ-परंपरा का गुरुमुख से अध्ययन।",
        },
        {
          title: "संस्कृत व्याकरण",
          desc: "भाषा की शुद्धता एवं शास्त्र-बोध के लिए संस्कृत व्याकरण का आधारभूत अध्ययन।",
        },
        {
          title: "वेदांग एवं शास्त्र",
          desc: "वेद के अंगों एवं शास्त्रीय ग्रंथों का परिचय तथा अध्ययन।",
        },
        {
          title: "योग एवं संस्कार",
          desc: "संतुलित जीवन के लिए योग, संयम और श्रेष्ठ संस्कारों का अभ्यास।",
        },
      ],
    },
    gurukul: {
      eyebrow: "गुरुकुल जीवन",
      title: "अनुशासन, सेवा और साधना का वातावरण",
      intro:
        "गुरुकुल का जीवन केवल पढ़ाई तक सीमित नहीं है। यहाँ दैनिक जीवन ही शिक्षा का अंग है।",
      items: [
        {
          title: "गुरु-शिष्य परंपरा",
          desc: "गुरु के सान्निध्य में रहकर ज्ञान, विनय और सेवा का अभ्यास।",
        },
        {
          title: "आवासीय व्यवस्था",
          desc: "विद्यार्थियों के लिए शांत एवं अनुशासित आवासीय वातावरण।",
        },
        {
          title: "सात्विक भोजन",
          desc: "शुद्ध, सादा एवं सात्विक आहार, जो तन और मन दोनों को स्वस्थ रखे।",
        },
        {
          title: "आध्यात्मिक वातावरण",
          desc: "मंत्र, पूजन और साधना से भरा पवित्र एवं शांत परिवेश।",
        },
        {
          title: "दैनिक दिनचर्या",
          desc: "प्रातःकाल से सायंकाल तक नियमित एवं व्यवस्थित दिनचर्या।",
        },
        {
          title: "योग एवं अनुशासन",
          desc: "शारीरिक, मानसिक और आध्यात्मिक संतुलन के लिए नियमित योगाभ्यास।",
        },
      ],
    },
    activities: {
      eyebrow: "गतिविधियां",
      title: "परंपरा को जीवंत रखती गतिविधियां",
      intro: "अध्ययन के साथ विद्यार्थी वैदिक परंपरा के विविध अनुष्ठानों में सहभागी बनते हैं।",
      items: [
        {
          title: "वैदिक मंत्रोच्चार",
          desc: "स्वर एवं शुद्ध उच्चारण के साथ सामूहिक मंत्र पाठ।",
        },
        {
          title: "यज्ञ एवं अनुष्ठान",
          desc: "विधि-विधान से यज्ञ एवं धार्मिक अनुष्ठानों का अभ्यास।",
        },
        {
          title: "संस्कृत अध्ययन",
          desc: "संस्कृत भाषा का पठन, लेखन एवं संभाषण।",
        },
        {
          title: "सांस्कृतिक कार्यक्रम",
          desc: "पर्व-उत्सवों एवं सांस्कृतिक आयोजनों में सहभागिता।",
        },
      ],
      imageNote: "तस्वीर जोड़ें",
    },
    gallery: {
      eyebrow: "गैलरी",
      title: "फोटो एवं वीडियो गैलरी",
      intro: "गुरुकुल के जीवन, अध्ययन और अनुष्ठानों की झलकियाँ।",
      labels: [
        "वैदिक पाठ",
        "यज्ञ अनुष्ठान",
        "गुरुकुल की झलक",
        "संस्कृत कक्षा",
        "सांस्कृतिक कार्यक्रम",
        "दैनिक दिनचर्या",
      ],
      video: "वीडियो",
      btn: "पूरी गैलरी देखें",
      placeholder: "तस्वीर जोड़ें",
      altPrefix: "गुरुकुल गैलरी",
    },
    donation: {
      title: "वैदिक शिक्षा की इस पावन परंपरा में सहभागी बनें।",
      text: "आपका सहयोग वैदिक शिक्षा, विद्यार्थियों के आवास एवं सात्विक भोजन तथा गुरुकुल परंपरा को आगे बढ़ाने में सहायक होगा।",
      btn: "सहयोग करें",
      note: "दान संबंधी जानकारी के लिए कृपया संपर्क करें।",
    },
    contact: {
      eyebrow: "संपर्क",
      title: "हमसे जुड़ें",
      intro: "विद्यालय, प्रवेश अथवा सहयोग के संबंध में जानकारी के लिए संपर्क करें।",
      phone: "फोन",
      whatsapp: "व्हाट्सऐप",
      email: "ईमेल",
      address: "पता",
      phonePlaceholder: "फोन नंबर शीघ्र जोड़ा जाएगा",
      emailPlaceholder: "ईमेल शीघ्र जोड़ा जाएगा",
      addressPlaceholder: "विद्यालय का पता शीघ्र जोड़ा जाएगा",
      callBtn: "फोन करें",
      waBtn: "व्हाट्सऐप पर संदेश",
      mapTitle: "विद्यालय का स्थान",
      mapPlaceholder: "विद्यालय का स्थान",
    },
    footer: {
      desc: "वैदिक शिक्षा, भारतीय संस्कृति और गुरु-शिष्य परंपरा को समर्पित एक पावन संस्थान।",
      quick: "त्वरित लिंक",
      contact: "संपर्क",
      follow: "सोशल मीडिया",
      social: ["वेबसाइट", "साझा करें", "ईमेल"],
      copyright: "सर्वाधिकार सुरक्षित।",
      closing: "सर्वे भवन्तु सुखिनः।",
      closingMeaning: "सभी सुखी हों।",
    },
  },
  en: {
    htmlLang: "en",
    brandName: "Shri Someshwar Ved Vidyalay",
    brandPlace: "Ujjain, Madhya Pradesh",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    nav: {
      home: "Home",
      about: "About Us",
      education: "Education",
      gurukul: "Gurukul Life",
      activities: "Activities",
      gallery: "Gallery",
      contact: "Contact",
    },
    donate: "Donate",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    langLabel: "Select language",
    hero: {
      badge: "The Sacred Tradition of Vedic Knowledge",
      line1: "Illuminating Minds,",
      line2: "Building Eternal Values",
      shloka: "विद्या ददाति विनयम्।",
      shlokaMeaning: "Knowledge bestows humility.",
      desc: "Nurturing holistic development through Indian culture, Vedic education and the sacred Guru-Shishya tradition.",
      cta1: "Explore Our Gurukul",
      cta2: "Explore Gallery",
      imageAlt: "A view of the Gurukul at Shri Someshwar Ved Vidyalay",
      imageNote: "Add an authentic Gurukul photograph here",
    },
    about: {
      eyebrow: "About Us",
      line1: "Education is more than knowledge,",
      line2: "It is the foundation of life.",
      intro:
        "Shri Someshwar Ved Vidyalay in Ujjain is a Vedic learning institution where students are taught Indian knowledge traditions, Vedic studies and values. Alongside academics, discipline, service and spiritual values are nurtured.",
      quote: "सा विद्या या विमुक्तये।",
      quoteMeaning: "True knowledge is that which leads to liberation.",
      points: [
        {
          title: "Our Mission",
          text: "To keep the Vedic and Shastric traditions alive by shaping students who are learned, cultured and of strong character.",
        },
        {
          title: "Our Vision",
          text: "A society that honours Vedic knowledge and carries it to the next generation with reverence.",
        },
        {
          title: "Indian Philosophy of Education",
          text: "Education is not mere information; it is the refinement of mind, speech and conduct. This is the heart of our tradition.",
        },
        {
          title: "Guru-Shishya Tradition",
          text: "Knowledge passed on naturally in the presence of the teacher through listening, reflection and practice.",
        },
      ],
    },
    education: {
      eyebrow: "Vedic Education",
      title: "In-depth study of traditional disciplines",
      intro:
        "Students follow a structured and disciplined study of the core subjects of the Vedic tradition.",
      items: [
        {
          title: "Vedic Studies",
          desc: "Study of correct pronunciation, intonation and recitation of the Vedas directly from the teacher.",
        },
        {
          title: "Sanskrit Grammar",
          desc: "Foundational study of Sanskrit grammar for linguistic precision and understanding of the Shastras.",
        },
        {
          title: "Vedanga & Shastra",
          desc: "Introduction to and study of the limbs of the Veda and classical scriptural texts.",
        },
        {
          title: "Yoga & Values",
          desc: "Practice of yoga, self-restraint and refined values for a balanced life.",
        },
      ],
    },
    gurukul: {
      eyebrow: "Gurukul Life",
      title: "An environment of discipline, service and sadhana",
      intro:
        "Life in the Gurukul is not limited to studies. Here, everyday living is itself a part of education.",
      items: [
        {
          title: "Guru-Shishya Tradition",
          desc: "Learning humility, service and knowledge while living in the presence of the teacher.",
        },
        {
          title: "Residential Facilities",
          desc: "A calm and disciplined residential environment for students.",
        },
        {
          title: "Satvik Meals",
          desc: "Pure, simple and satvik food that keeps both body and mind healthy.",
        },
        {
          title: "Spiritual Environment",
          desc: "A sacred and peaceful setting filled with mantras, worship and sadhana.",
        },
        {
          title: "Daily Routine",
          desc: "A regular and well-ordered routine from dawn to dusk.",
        },
        {
          title: "Yoga & Discipline",
          desc: "Regular yoga practice for physical, mental and spiritual balance.",
        },
      ],
    },
    activities: {
      eyebrow: "Activities",
      title: "Activities that keep the tradition alive",
      intro:
        "Alongside their studies, students take part in the many rituals of the Vedic tradition.",
      items: [
        {
          title: "Vedic Chanting",
          desc: "Group recitation of mantras with proper intonation and pronunciation.",
        },
        {
          title: "Yajna & Rituals",
          desc: "Practice of yajna and religious rituals performed in the prescribed manner.",
        },
        {
          title: "Sanskrit Learning",
          desc: "Reading, writing and speaking the Sanskrit language.",
        },
        {
          title: "Cultural Activities",
          desc: "Participation in festivals and cultural events.",
        },
      ],
      imageNote: "Add photograph",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Photo & Video Gallery",
      intro: "Glimpses of life, learning and rituals at the Gurukul.",
      labels: [
        "Vedic Recitation",
        "Yajna Ritual",
        "Gurukul Glimpse",
        "Sanskrit Class",
        "Cultural Programme",
        "Daily Routine",
      ],
      video: "Video",
      btn: "View Full Gallery",
      placeholder: "Add photograph",
      altPrefix: "Gurukul gallery",
    },
    donation: {
      title: "Become a Part of the Sacred Tradition of Vedic Education.",
      text: "Your support helps sustain Vedic education, student accommodation and satvik meals, and carries the Gurukul tradition forward.",
      btn: "Support Us",
      note: "Please get in touch for donation details.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in Touch",
      intro:
        "Reach out for information about the Vidyalay, admissions or ways to support our work.",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      address: "Address",
      phonePlaceholder: "Phone number will be added soon",
      emailPlaceholder: "Email will be added soon",
      addressPlaceholder: "Vidyalay address will be added soon",
      callBtn: "Call Us",
      waBtn: "Message on WhatsApp",
      mapTitle: "Vidyalay location",
      mapPlaceholder: "Google Map will be added here",
    },
    footer: {
      desc: "A sacred institution devoted to Vedic education, Indian culture and the Guru-Shishya tradition.",
      quick: "Quick Links",
      contact: "Contact",
      follow: "Social Media",
      social: ["Website", "Share", "Email"],
      copyright: "All rights reserved.",
      closing: "सर्वे भवन्तु सुखिनः।",
      closingMeaning: "May all be happy.",
    },
  },
};

type Lang = keyof typeof content;
const STORAGE_KEY = "ssvv-lang";

const NAV_ITEMS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "education", key: "education" },
  { id: "gurukul", key: "gurukul" },
  { id: "activities", key: "activities" },
  { id: "gallery", key: "gallery" },
  { id: "contact", key: "contact" },
] as const;

const ABOUT_ICONS = [Sparkles, Sun, BookOpen, Users];
const EDU_ICONS = [BookOpen, Languages, Scroll, Sparkles];
const GURUKUL_ICONS = [Users, BedDouble, Utensils, Flame, Clock, Sun];
const ACTIVITY_ICONS = [Mic, Flame, Library, Drama];

const NUM_HI = ["०१", "०२", "०३", "०४", "०५", "०६"];
const NUM_EN = ["01", "02", "03", "04", "05", "06"];

/* =========================================================
   SMALL HELPERS
   ========================================================= */

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Neutral, elegant fallback shown when a photograph is missing. */
function Fallback({ note, icon }: { note: string; icon?: ReactNode }) {
  return (
    <div className="fallback">
      {icon ?? <Camera size={32} strokeWidth={1.4} aria-hidden="true" />}
      <p>{note}</p>
    </div>
  );
}

/**
 * Image that gracefully falls back when `src` is null or the file
 * cannot be loaded (e.g. the photograph has not been added yet).
 */
function SafeImage({
  src,
  alt,
  fallback,
  lazy = false,
  className,
}: {
  src: string | null;
  alt: string;
  fallback: ReactNode;
  lazy?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    // Catches images that failed before React attached onError (SSR + hydration).
    const el = ref.current;
    if (!lazy && el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src, lazy]);

  if (!src || failed) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      loading={lazy ? "lazy" : "eager"}
      onError={() => setFailed(true)}
    />
  );
}

function LangSwitch({
  lang,
  onChange,
  label,
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
  label: string;
}) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <button
        type="button"
        aria-pressed={lang === "hi"}
        onClick={() => onChange("hi")}
        lang="hi"
      >
        हिन्दी
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => onChange("en")}
        lang="en"
      >
        EN
      </button>
    </div>
  );
}

/* =========================================================
   PAGE
   ========================================================= */

export default function Home() {
  // Always start with Hindi so server and first client render match
  // (avoids hydration errors). Saved preference is restored after mount.
  const [lang, setLang] = useState<Lang>("hi");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = content[lang];
  const nums = lang === "hi" ? NUM_HI : NUM_EN;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") setLang(saved);
    } catch {
      /* storage unavailable – ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = content[lang].htmlLang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const changeLang = useCallback((l: Lang) => {
    setLang(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const year = new Date().getFullYear();
  const waHref = CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`
    : "#contact";
  const telHref = CONTACT.phone ? `tel:${CONTACT.phone.replace(/\s/g, "")}` : "#contact";

  return (
    <MotionConfig reducedMotion="user">
      <div className="site" data-lang={lang}>
        {/* ---------------- NAVBAR ---------------- */}
        <SiteHeader
  lang={lang}
  onLanguageChange={changeLang}
/>

        <main>
          {/* ---------------- HERO ---------------- */}
          <section id="home" className="hero" aria-labelledby="hero-title">
            <div className="container hero__grid">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <span className="badge">
                  <Sparkles size={15} aria-hidden="true" />
                  {t.hero.badge}
                </span>
                <h1 id="hero-title">
                  <span>{t.hero.line1}</span>
                  <span>{t.hero.line2}</span>
                </h1>
                <div className="hero__shloka">
                  <strong lang="sa">{t.hero.shloka}</strong>
                  <small>{t.hero.shlokaMeaning}</small>
                </div>
                <p className="hero__desc">{t.hero.desc}</p>
                <div className="hero__cta">
                  <a href="#gurukul" className="btn btn--primary">
                    {t.hero.cta1}
                  </a>
                  <a href="#gallery" className="btn btn--outline">
                    {t.hero.cta2}
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="hero__media"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              >
                <div className="hero__frame">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt={t.hero.imageAlt}
                    fallback={
                      <Fallback
                        note={t.hero.imageNote}
                        icon={<Flame size={42} strokeWidth={1.3} aria-hidden="true" />}
                      />
                    }
                  />
                </div>
              </motion.div>
            </div>
          </section>

          {/* ---------------- ABOUT ---------------- */}
          <section id="about" className="section section--ivory" aria-labelledby="about-title">
            <div className="container about__grid">
              <Reveal className="about__lead">
                <span className="eyebrow">{t.about.eyebrow}</span>
                <h2 id="about-title">
                  {t.about.line1}
                  <br />
                  {t.about.line2}
                </h2>
                <div className="divider" aria-hidden="true">
                  <Flame size={16} />
                </div>
                <p>{t.about.intro}</p>
                <blockquote className="quote">
                  <strong lang="sa">{t.about.quote}</strong>
                  <small>{t.about.quoteMeaning}</small>
                </blockquote>
              </Reveal>

              <div className="about__points">
                {t.about.points.map((p, i) => {
                  const Icon = ABOUT_ICONS[i];
                  return (
                    <Reveal key={p.title} delay={i * 0.08}>
                      <div className="point">
                        <span className="point__icon" aria-hidden="true">
                          <Icon size={22} />
                        </span>
                        <div>
                          <h3>{p.title}</h3>
                          <p>{p.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ---------------- EDUCATION ---------------- */}
          <section id="education" className="section" aria-labelledby="edu-title">
            <div className="container">
              <Reveal className="section-head">
                <span className="eyebrow">{t.education.eyebrow}</span>
                <h2 id="edu-title">{t.education.title}</h2>
                <p>{t.education.intro}</p>
              </Reveal>
              <div className="card-grid card-grid--4">
                {t.education.items.map((item, i) => {
                  const Icon = EDU_ICONS[i];
                  return (
                    <Reveal key={item.title} delay={i * 0.08}>
                      <motion.article
                        className="card"
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <span className="card__num" aria-hidden="true">
                          {nums[i]}
                        </span>
                        <span className="card__icon" aria-hidden="true">
                          <Icon size={24} />
                        </span>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </motion.article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ---------------- GURUKUL LIFE ---------------- */}
          <section id="gurukul" className="section section--ivory" aria-labelledby="gurukul-title">
            <div className="container">
              <Reveal className="section-head">
                <span className="eyebrow">{t.gurukul.eyebrow}</span>
                <h2 id="gurukul-title">{t.gurukul.title}</h2>
                <p>{t.gurukul.intro}</p>
              </Reveal>
              <div className="card-grid card-grid--3">
                {t.gurukul.items.map((item, i) => {
                  const Icon = GURUKUL_ICONS[i];
                  return (
                    <Reveal key={item.title} delay={(i % 3) * 0.08}>
                      <motion.article
                        className="life-item"
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25 }}
                      >
                        <span className="life-item__icon" aria-hidden="true">
                          <Icon size={24} />
                        </span>
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.desc}</p>
                        </div>
                      </motion.article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ---------------- ACTIVITIES ---------------- */}
          <section id="activities" className="section" aria-labelledby="act-title">
            <div className="container">
              <Reveal className="section-head">
                <span className="eyebrow">{t.activities.eyebrow}</span>
                <h2 id="act-title">{t.activities.title}</h2>
                <p>{t.activities.intro}</p>
              </Reveal>
              <div className="activity-grid">
                {t.activities.items.map((item, i) => {
                  const Icon = ACTIVITY_ICONS[i];
                  return (
                    <Reveal key={item.title} delay={i * 0.08}>
                      <article className="activity">
                        <SafeImage
                          src={ACTIVITY_IMAGES[i]}
                          alt={item.title}
                          lazy
                          fallback={
                            <Fallback
                              note={t.activities.imageNote}
                              icon={<Icon size={34} strokeWidth={1.4} aria-hidden="true" />}
                            />
                          }
                        />
                        <div className="activity__body">
                          <h3>{item.title}</h3>
                          <p>{item.desc}</p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ---------------- GALLERY ---------------- */}
          <section id="gallery" className="section section--ivory" aria-labelledby="gallery-title">
            <div className="container">
              <Reveal className="section-head">
                <span className="eyebrow">{t.gallery.eyebrow}</span>
                <h2 id="gallery-title">{t.gallery.title}</h2>
                <p>{t.gallery.intro}</p>
              </Reveal>
              <div className="gallery-grid">
                {GALLERY_ITEMS.map((g, i) => {
                  const label = t.gallery.labels[g.labelIndex];
                  const cls = [
                    "gallery-item",
                    g.span === "wide" ? "gallery-item--wide" : "",
                    g.span === "tall" ? "gallery-item--tall" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");
                  return (
                    <motion.figure
                      key={i}
                      className={cls}
                      initial={{ opacity: 0, scale: 0.97 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                    >
                      <SafeImage
                        src={g.src}
                        alt={`${t.gallery.altPrefix} – ${label}`}
                        lazy
                        fallback={<Fallback note={t.gallery.placeholder} />}
                      />
                      {g.type === "video" && (
                        <>
                          <span className="video-tag">{t.gallery.video}</span>
                          <span className="video-play" aria-hidden="true">
                            <Play size={26} fill="currentColor" />
                          </span>
                        </>
                      )}
                      <figcaption className="gallery-item__label">{label}</figcaption>
                    </motion.figure>
                  );
                })}
              </div>
              <div className="center-row">
                <a href="#gallery" className="btn btn--primary">
                  {t.gallery.btn}
                </a>
              </div>
            </div>
          </section>

          {/* ---------------- DONATION ---------------- */}
          <section id="donation" className="donation" aria-labelledby="donation-title">
            <div className="container">
              <Reveal className="donation__inner">
                <span className="donation__heart" aria-hidden="true">
                  <Heart size={30} />
                </span>
                <h2 id="donation-title">{t.donation.title}</h2>
                <p>{t.donation.text}</p>
                <a href="#contact" className="btn btn--gold">
                  <Heart size={18} aria-hidden="true" />
                  {t.donation.btn}
                </a>
                <small>{t.donation.note}</small>
              </Reveal>
            </div>
          </section>

          {/* ---------------- CONTACT ---------------- */}
          <section id="contact" className="section" aria-labelledby="contact-title">
            <div className="container contact__grid">
              <Reveal>
                <div className="section-head" style={{ marginBottom: 28 }}>
                  <span className="eyebrow">{t.contact.eyebrow}</span>
                  <h2 id="contact-title">{t.contact.title}</h2>
                  <p>{t.contact.intro}</p>
                </div>
                <ul className="contact__list">
                  <li className="contact__item">
                    <span className="point__icon" aria-hidden="true">
                      <Phone size={20} />
                    </span>
                    <div>
                      <strong>{t.contact.phone}</strong>
                      <span>{CONTACT.phone || t.contact.phonePlaceholder}</span>
                    </div>
                  </li>
                  <li className="contact__item">
                    <span className="point__icon" aria-hidden="true">
                      <Mail size={20} />
                    </span>
                    <div>
                      <strong>{t.contact.email}</strong>
                      <span>{CONTACT.email || t.contact.emailPlaceholder}</span>
                    </div>
                  </li>
                  <li className="contact__item">
                    <span className="point__icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <strong>{t.contact.address}</strong>
                      <span>{CONTACT.address || t.contact.addressPlaceholder}</span>
                    </div>
                  </li>
                </ul>
                <div className="contact__cta">
                  <a href={telHref} className="btn btn--primary">
                    <Phone size={18} aria-hidden="true" />
                    {t.contact.callBtn}
                  </a>
                  <a
                    href={waHref}
                    className="btn btn--outline"
                    {...(CONTACT.whatsapp
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    {t.contact.waBtn}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="map">
                {CONTACT.mapEmbedUrl ? (
                  <iframe
                    src={CONTACT.mapEmbedUrl}
                    title={t.contact.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="map__placeholder">
                    <MapPin size={36} strokeWidth={1.4} aria-hidden="true" />
                    <strong>{t.contact.mapTitle}</strong>
                    <span>{t.contact.mapPlaceholder}</span>
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        </main>

        {/* ---------------- FOOTER ---------------- */}
<SiteFooter lang={lang} />
      </div>
    </MotionConfig>
  );
}