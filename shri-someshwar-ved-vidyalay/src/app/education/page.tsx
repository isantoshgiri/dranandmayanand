
"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  BookOpen, ScrollText, Flame, GraduationCap, Landmark,
  Languages, Compass, Sparkles, ShieldCheck, Users,
  HeartHandshake, BookMarked, ArrowRight, ChevronRight,
  Clock, Award, Library, Flower2, Target, Eye,
  Sun, CheckCircle2
} from "lucide-react";

const content = {
  hi: {
    heroTag: "हमारी शिक्षा व्यवस्था",
    heroTitle: "वैदिक ज्ञान की",
    heroHighlight: "समृद्ध परंपरा",
    heroDesc: "श्री सोमेश्वर वेद विद्यालय, उज्जैन में यजुर्वेद, कर्मकाण्ड, ज्योतिष, दुर्गासप्तशती, संस्कृत एवं आधुनिक विषयों सहित भारतीय ज्ञान परंपरा से जुड़े विभिन्न विषयों के अध्ययन पर ध्यान दिया जाता है।",
    heroDesc2: "हमारा प्रयास है कि विद्यार्थियों को ज्ञान के साथ संस्कार, अनुशासन, सेवा और सदाचार की शिक्षा भी प्राप्त हो।",
    subjectsBtn: "पाठ्यक्रम देखें",
    contactBtn: "संपर्क करें",
    mainStudy: "मुख्य वैदिक अध्ययन",
    ved: "यजुर्वेद",
    purposeTag: "शिक्षा का उद्देश्य",
    purposeTitle: "केवल शिक्षा नहीं,",
    purposeHighlight: "जीवन निर्माण",
    purpose: [
      "भारतीय गुरुकुल परंपरा में शिक्षा का अर्थ केवल पुस्तकीय ज्ञान प्राप्त करना नहीं, बल्कि जीवन को ज्ञान, अनुशासन और संस्कारों से समृद्ध बनाना भी है।",
      "श्री सोमेश्वर वेद विद्यालय में वैदिक अध्ययन के साथ कर्मकाण्ड, ज्योतिष, दुर्गासप्तशती, संस्कृत एवं आधुनिक विषयों से संबंधित अध्ययन को महत्व दिया जाता है।",
      "विद्यार्थियों को अध्ययन के साथ मंत्रोच्चार, स्वाध्याय, धार्मिक परंपराओं और सदाचार के महत्व से परिचित कराने का प्रयास किया जाता है।",
      "हमारा उद्देश्य ऐसी शिक्षा व्यवस्था को प्रोत्साहित करना है जिसमें ज्ञान के साथ विनम्रता, सेवा, जिम्मेदारी और चरित्र निर्माण का समन्वय हो।"
    ],
    curriculumTag: "हमारा पाठ्यक्रम",
    curriculumTitle: "अध्ययन के प्रमुख विषय",
    curriculumDesc: "वैदिक ज्ञान, कर्मकाण्ड, शास्त्रीय परंपरा और आधुनिक विषयों से जुड़े अध्ययन का परिचय।",
    areas: "अध्ययन के प्रमुख क्षेत्र",
    bhagwatTag: "शीघ्र प्रारंभ",
    bhagwatTitle: "श्रीमद्भागवत कथा",
    bhagwatDesc: "भारतीय भक्ति परंपरा और श्रीमद्भागवत के आध्यात्मिक महत्व से परिचित कराने के उद्देश्य से श्रीमद्भागवत कथा से संबंधित अध्ययन एवं गतिविधियाँ भविष्य में प्रारंभ करने की योजना है।",
    bhagwatNote: "शीघ्र प्रारंभ होने वाली शैक्षणिक पहल",
    methodTag: "अध्ययन पद्धति",
    methodTitle: "गुरु-शिष्य परंपरा से अध्ययन",
    methodDesc: "भारतीय गुरुकुल परंपरा में गुरु का मार्गदर्शन, नियमित अभ्यास और स्वाध्याय शिक्षा के महत्वपूर्ण अंग हैं।",
    valuesTag: "शिक्षा के साथ संस्कार",
    valuesTitle: "हमारे शैक्षणिक मूल्य",
    valuesDesc: "शिक्षा के माध्यम से विद्यार्थियों में ज्ञान के साथ अच्छे विचार, उत्तम व्यवहार और जिम्मेदारी की भावना विकसित करना।",
    institutionTag: "संस्थागत परिचय",
    institutionTitle: "विद्यालय का संचालन एवं मार्गदर्शन",
    institutionDesc: "संस्था के संचालन, शैक्षणिक मार्गदर्शन और व्यवस्थापन से संबंधित जानकारी।",
    managedBy: "संचालन द्वारा",
    committeeDesc: "श्री सोमेश्वर वेद विद्यालय का संचालन श्री गुरु शरण वेद विद्या समिति द्वारा किया जाता है।",
    recognition: "मान्यता प्राप्त",
    recognitionDesc: "विद्यालय द्वारा दी गई जानकारी के अनुसार, संस्था महर्षि पतंजलि शिक्षण संस्थान, भोपाल (MPSS Bhopal) से मान्यता प्राप्त है।",
    president: "अध्यक्ष",
    faqTag: "सामान्य प्रश्न",
    faqTitle: "शिक्षा से जुड़े कुछ प्रश्न",
    ctaTag: "ज्ञान • संस्कार • साधना",
    ctaTitle: "वैदिक शिक्षा की",
    ctaHighlight: "इस पावन परंपरा से जुड़ें",
    ctaDesc: "श्री सोमेश्वर वेद विद्यालय की शिक्षा व्यवस्था, अध्ययन विषयों और अन्य जानकारी के लिए हमसे संपर्क करें।",
    contact: "संपर्क करें",
    about: "संस्था के बारे में",
    visualTag: "वैदिक शिक्षा परंपरा",
    visualTitle: "यजुर्वेद",
    visualSubtitle: "ज्ञान • साधना • संस्कार",
    visualName: "श्री सोमेश्वर वेद विद्यालय",
    location: "उज्जैन, मध्य प्रदेश"
  },
  en: {
    heroTag: "OUR EDUCATION SYSTEM",
    heroTitle: "The Rich Tradition of",
    heroHighlight: "Vedic Knowledge",
    heroDesc: "Shri Someshwar Ved Vidyalaya, Ujjain focuses on the study of Yajurveda, Karmakand, Jyotish, Durga Saptashati, Sanskrit, modern subjects and various areas of Indian knowledge traditions.",
    heroDesc2: "Our endeavour is to provide students with knowledge along with values, discipline, service and good conduct.",
    subjectsBtn: "Explore Curriculum",
    contactBtn: "Contact Us",
    mainStudy: "PRIMARY VEDIC STUDY",
    ved: "Yajurveda",
    purposeTag: "PURPOSE OF EDUCATION",
    purposeTitle: "More Than Education,",
    purposeHighlight: "Building Character",
    purpose: [
      "In the Indian Gurukul tradition, education is not limited to book-based learning. It also means enriching life through knowledge, discipline and values.",
      "Along with Vedic studies, Shri Someshwar Ved Vidyalaya gives importance to Karmakand, Jyotish, Durga Saptashati, Sanskrit and modern subjects.",
      "Students are encouraged to understand mantra recitation, self-study, religious traditions and the importance of good conduct.",
      "Our aim is to encourage an educational environment that combines knowledge with humility, service, responsibility and character development."
    ],
    curriculumTag: "OUR CURRICULUM",
    curriculumTitle: "Key Areas of Study",
    curriculumDesc: "An introduction to Vedic knowledge, Karmakand, classical traditions and modern subjects.",
    areas: "KEY AREAS OF STUDY",
    bhagwatTag: "COMING SOON",
    bhagwatTitle: "Shrimad Bhagwat Katha",
    bhagwatDesc: "With the aim of introducing students to Indian devotional traditions and the spiritual significance of the Shrimad Bhagwat, related educational activities are planned for the future.",
    bhagwatNote: "An upcoming educational initiative",
    methodTag: "LEARNING APPROACH",
    methodTitle: "Learning Through the Guru-Shishya Tradition",
    methodDesc: "In the Indian Gurukul tradition, guidance from teachers, regular practice and self-study are important parts of education.",
    valuesTag: "VALUES ALONG WITH EDUCATION",
    valuesTitle: "Our Educational Values",
    valuesDesc: "Developing knowledge, positive thinking, good conduct and a sense of responsibility through education.",
    institutionTag: "INSTITUTIONAL PROFILE",
    institutionTitle: "Institutional Management and Guidance",
    institutionDesc: "Information about the management, academic guidance and administration of the institution.",
    managedBy: "MANAGED BY",
    committeeDesc: "Shri Someshwar Ved Vidyalaya is managed by Shri Guru Sharan Ved Vidya Samiti.",
    recognition: "INSTITUTIONAL RECOGNITION",
    recognitionDesc: "As per the information provided by the school, the institution is recognised by Maharshi Patanjali Shikshan Sansthan, Bhopal (MPSS Bhopal).",
    president: "PRESIDENT",
    faqTag: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Questions About Education",
    ctaTag: "KNOWLEDGE • VALUES • DISCIPLINE",
    ctaTitle: "Become Part of the",
    ctaHighlight: "Tradition of Vedic Education",
    ctaDesc: "Contact us to learn more about the education system, subjects and other details of Shri Someshwar Ved Vidyalaya.",
    contact: "Contact Us",
    about: "About the Institution",
    visualTag: "VEDIC EDUCATION TRADITION",
    visualTitle: "Yajurveda",
    visualSubtitle: "Knowledge • Practice • Values",
    visualName: "Shri Someshwar Ved Vidyalaya",
    location: "Ujjain, Madhya Pradesh"
  }
};

const subjects = [
  {
    icon: BookOpen,
    title: { hi: "यजुर्वेद अध्ययन", en: "Yajurveda Studies" },
    subtitle: { hi: "मुख्य वैदिक अध्ययन", en: "Primary Vedic Study" },
    desc: {
      hi: "यजुर्वेद के मंत्रों, वैदिक परंपराओं, यज्ञ संबंधी ज्ञान और वैदिक साहित्य का अध्ययन। विद्यार्थियों को मंत्रों के शुद्ध उच्चारण, अर्थ और उनके पारंपरिक महत्व से परिचित कराने का प्रयास।",
      en: "Study of Yajurveda mantras, Vedic traditions, knowledge related to Yajnas and Vedic literature. Students are introduced to correct pronunciation, meanings and traditional significance of the mantras."
    },
    topics: {
      hi: ["यजुर्वेद के मंत्र", "मंत्रों का शुद्ध उच्चारण", "वैदिक संहिता का परिचय", "यज्ञ एवं वैदिक परंपरा"],
      en: ["Yajurveda mantras", "Correct mantra pronunciation", "Introduction to Vedic Samhita", "Yajna and Vedic traditions"]
    }
  },
  {
    icon: Flame,
    title: { hi: "कर्मकाण्ड", en: "Karmakand" },
    subtitle: { hi: "वैदिक संस्कार एवं अनुष्ठान", en: "Vedic Rituals and Ceremonies" },
    desc: {
      hi: "भारतीय धार्मिक एवं वैदिक परंपराओं में कर्मकाण्ड का विशेष महत्व है। इसके अंतर्गत विभिन्न धार्मिक विधियों, पूजा-पद्धतियों, संस्कारों और अनुष्ठानों का अध्ययन कराया जाता है।",
      en: "Karmakand holds an important place in Indian religious and Vedic traditions. It introduces students to traditional rituals, worship methods, ceremonies and sacred practices."
    },
    topics: {
      hi: ["पूजा-पद्धति", "वैदिक अनुष्ठान", "संस्कार विधि", "हवन एवं यज्ञ प्रक्रिया"],
      en: ["Worship methods", "Vedic rituals", "Ceremonial practices", "Havan and Yajna procedures"]
    }
  },
  {
    icon: Compass,
    title: { hi: "ज्योतिष शास्त्र", en: "Jyotish Shastra" },
    subtitle: { hi: "भारतीय ज्योतिष परंपरा", en: "Indian Astrology Tradition" },
    desc: {
      hi: "भारतीय ज्योतिष शास्त्र की मूल अवधारणाओं, पारंपरिक गणनाओं और पंचांग संबंधी ज्ञान का परिचय एवं अध्ययन।",
      en: "An introduction to the fundamental concepts of Indian astrology, traditional calculations and knowledge related to the Panchang."
    },
    topics: {
      hi: ["ज्योतिष का परिचय", "पंचांग का ज्ञान", "ग्रह एवं राशियों का परिचय", "पारंपरिक ज्योतिषीय गणनाएँ"],
      en: ["Introduction to Jyotish", "Panchang knowledge", "Introduction to planets and zodiac signs", "Traditional astrological calculations"]
    }
  },
  {
    icon: Flower2,
    title: { hi: "दुर्गासप्तशती", en: "Durga Saptashati" },
    subtitle: { hi: "देवी उपासना एवं पाठ परंपरा", en: "Devi Worship and Recitation" },
    desc: {
      hi: "श्री दुर्गासप्तशती की धार्मिक एवं आध्यात्मिक परंपरा का अध्ययन। पाठ की विधि, शुद्ध उच्चारण, अध्यायों और स्तोत्रों का परिचय।",
      en: "Study of the religious and spiritual tradition of Durga Saptashati, including recitation methods, correct pronunciation, chapters and hymns."
    },
    topics: {
      hi: ["दुर्गासप्तशती का परिचय", "पाठ एवं उच्चारण", "देवी महात्म्य", "स्तोत्र एवं मंत्र परंपरा"],
      en: ["Introduction to Durga Saptashati", "Recitation and pronunciation", "Devi Mahatmya", "Hymns and mantra traditions"]
    }
  },
  {
    icon: Languages,
    title: { hi: "संस्कृत एवं व्याकरण", en: "Sanskrit and Grammar" },
    subtitle: { hi: "भाषा और शास्त्रीय अध्ययन", en: "Language and Classical Studies" },
    desc: {
      hi: "संस्कृत भाषा भारतीय ज्ञान परंपरा का महत्वपूर्ण आधार है। विद्यार्थियों को भाषा, व्याकरण, शब्द ज्ञान और शुद्ध उच्चारण से परिचित कराया जाता है।",
      en: "Sanskrit is an important foundation of Indian knowledge traditions. Students are introduced to the language, grammar, vocabulary and correct pronunciation."
    },
    topics: {
      hi: ["संस्कृत भाषा", "व्याकरण का परिचय", "शब्द एवं धातु ज्ञान", "श्लोक एवं मंत्र उच्चारण"],
      en: ["Sanskrit language", "Introduction to grammar", "Vocabulary and roots", "Shloka and mantra pronunciation"]
    }
  },
  {
    icon: GraduationCap,
    title: { hi: "आधुनिक विषय", en: "Modern Subjects" },
    subtitle: { hi: "समकालीन शिक्षा", en: "Contemporary Education" },
    desc: {
      hi: "परंपरागत वैदिक शिक्षा के साथ विद्यार्थियों के सामान्य ज्ञान और आधुनिक शैक्षणिक विकास को भी महत्व दिया जाता है।",
      en: "Along with traditional Vedic education, importance is also given to general knowledge and the modern academic development of students."
    },
    topics: {
      hi: ["आधुनिक शैक्षणिक विषय", "सामान्य ज्ञान", "भाषा एवं संप्रेषण", "समसामयिक ज्ञान"],
      en: ["Modern academic subjects", "General knowledge", "Language and communication", "Current affairs"]
    }
  },
  {
    icon: Library,
    title: { hi: "शास्त्र एवं भारतीय ज्ञान परंपरा", en: "Shastras and Indian Knowledge Traditions" },
    subtitle: { hi: "शास्त्रीय अध्ययन", en: "Classical Studies" },
    desc: {
      hi: "भारतीय ज्ञान परंपरा से संबंधित शास्त्रों, धार्मिक साहित्य और पारंपरिक ज्ञान का परिचय एवं अध्ययन।",
      en: "An introduction to Shastras, religious literature and traditional knowledge associated with Indian knowledge systems."
    },
    topics: {
      hi: ["भारतीय शास्त्रीय परंपरा", "धार्मिक साहित्य", "नीति एवं सदाचार", "भारतीय संस्कृति"],
      en: ["Indian classical traditions", "Religious literature", "Ethics and good conduct", "Indian culture"]
    }
  },
  {
    icon: ScrollText,
    title: { hi: "मंत्र एवं स्तोत्र अध्ययन", en: "Mantra and Stotra Studies" },
    subtitle: { hi: "पाठ एवं उच्चारण", en: "Recitation and Pronunciation" },
    desc: {
      hi: "विभिन्न वैदिक मंत्रों, स्तोत्रों और प्रार्थनाओं का परिचय। शुद्ध उच्चारण, पाठ की परंपरा और नियमित अभ्यास पर ध्यान।",
      en: "An introduction to Vedic mantras, hymns and prayers, with emphasis on correct pronunciation, traditional recitation and regular practice."
    },
    topics: {
      hi: ["वैदिक मंत्र", "संस्कृत श्लोक", "स्तोत्र एवं प्रार्थना", "उच्चारण अभ्यास"],
      en: ["Vedic mantras", "Sanskrit verses", "Hymns and prayers", "Pronunciation practice"]
    }
  }
];

const methods = [
  {
    icon: Users,
    hi: "गुरु मार्गदर्शन",
    en: "Guidance from Teachers",
    hiText: "गुरुजनों के मार्गदर्शन में विषयों का अध्ययन।",
    enText: "Learning subjects under the guidance of teachers."
  },
  {
    icon: BookOpen,
    hi: "नियमित अध्ययन",
    en: "Regular Study",
    hiText: "पाठ, अभ्यास और विषयों की पुनरावृत्ति।",
    enText: "Lessons, practice and regular revision."
  },
  {
    icon: ScrollText,
    hi: "मंत्र उच्चारण",
    en: "Mantra Recitation",
    hiText: "मंत्रों एवं श्लोकों के शुद्ध उच्चारण का अभ्यास।",
    enText: "Practice of correct mantra and shloka pronunciation."
  },
  {
    icon: Sparkles,
    hi: "स्वाध्याय",
    en: "Self Study",
    hiText: "स्वयं अध्ययन और ज्ञान को समझने का प्रयास।",
    enText: "Independent study and understanding of knowledge."
  }
];

const values = [
  {
    icon: BookOpen,
    hi: "ज्ञान",
    en: "Knowledge",
    hiText: "वैदिक साहित्य, संस्कृत और शास्त्रीय विषयों का अध्ययन।",
    enText: "Study of Vedic literature, Sanskrit and classical subjects."
  },
  {
    icon: ShieldCheck,
    hi: "अनुशासन",
    en: "Discipline",
    hiText: "नियमित अध्ययन, समय पालन और आत्मानुशासन का विकास।",
    enText: "Developing regular study habits, punctuality and self-discipline."
  },
  {
    icon: HeartHandshake,
    hi: "सेवा",
    en: "Service",
    hiText: "गुरुजनों, समाज और जरूरतमंदों के प्रति सेवा भाव।",
    enText: "A spirit of service towards teachers, society and those in need."
  },
  {
    icon: Users,
    hi: "संस्कार",
    en: "Values",
    hiText: "विनम्रता, सदाचार और जीवन मूल्यों का विकास।",
    enText: "Developing humility, good conduct and positive life values."
  }
];

const faqs = [
  {
    hi: "श्री सोमेश्वर वेद विद्यालय में मुख्य रूप से कौन-सा वेद पढ़ाया जाता है?",
    en: "Which Veda is primarily taught at Shri Someshwar Ved Vidyalaya?",
    hiA: "विद्यालय द्वारा दी गई जानकारी के अनुसार यहाँ मुख्य वैदिक अध्ययन यजुर्वेद का है।",
    enA: "According to the information provided by the institution, Yajurveda is its primary Vedic area of study."
  },
  {
    hi: "क्या यहाँ कर्मकाण्ड एवं ज्योतिष का अध्ययन होता है?",
    en: "Are Karmakand and Jyotish taught here?",
    hiA: "हाँ, कर्मकाण्ड एवं ज्योतिष शास्त्र विद्यालय के बताए गए अध्ययन विषयों में शामिल हैं।",
    enA: "Yes. Karmakand and Jyotish Shastra are among the subjects listed by the institution."
  },
  {
    hi: "क्या दुर्गासप्तशती का अध्ययन भी कराया जाता है?",
    en: "Is Durga Saptashati also included?",
    hiA: "हाँ, दुर्गासप्तशती भी विद्यालय के बताए गए अध्ययन विषयों में शामिल है।",
    enA: "Yes. Durga Saptashati is also among the subjects listed by the institution."
  },
  {
    hi: "क्या आधुनिक विषयों की शिक्षा भी दी जाती है?",
    en: "Are modern subjects also included?",
    hiA: "हाँ, वैदिक अध्ययन के साथ आधुनिक विषयों को भी महत्व दिया जाता है।",
    enA: "Yes. Modern subjects are also given importance alongside Vedic studies."
  },
  {
    hi: "क्या श्रीमद्भागवत कथा का अध्ययन अभी प्रारंभ हो चुका है?",
    en: "Has Shrimad Bhagwat Katha started yet?",
    hiA: "श्रीमद्भागवत कथा से संबंधित शैक्षणिक पहल को Coming Soon के रूप में दर्शाया गया है।",
    enA: "The educational initiative related to Shrimad Bhagwat Katha is currently marked as Coming Soon."
  },
  {
    hi: "विद्यालय का संचालन कौन करता है?",
    en: "Who manages the institution?",
    hiA: "विद्यालय का संचालन श्री गुरु शरण वेद विद्या समिति द्वारा किया जाता है।",
    enA: "The institution is managed by Shri Guru Sharan Ved Vidya Samiti."
  }
];

function EducationVisual({ t }: { t: typeof content.hi }) {
  return (
    <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[30px] border border-[#d9bd7b] bg-gradient-to-br from-[#f6e9cc] via-[#e9d5a9] to-[#d5b77b] p-8 shadow-[0_25px_60px_rgba(80,35,15,0.13)] md:min-h-[470px]">
      <div className="absolute -right-20 -top-20 size-72 rounded-full border border-white/50" />
      <div className="absolute -right-10 -top-10 size-52 rounded-full border border-white/50" />
      <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-white/20 blur-3xl" />
      <div className="relative text-center">
        <div className="mx-auto flex size-28 items-center justify-center rounded-full border border-white/70 bg-[#fff8e7]/80 text-[#921820] shadow-xl">
          <BookOpen size={54} strokeWidth={1.3} />
        </div>
        <span className="mt-8 inline-block rounded-full border border-[#9f762e]/40 bg-[#fff8e7]/60 px-5 py-2 text-xs font-bold tracking-[0.2em] text-[#8d651f]">
          {t.visualTag}
        </span>
        <h3 className="mt-6 text-4xl font-bold text-[#5b2019] md:text-5xl">{t.visualTitle}</h3>
        <p className="mt-4 text-lg font-semibold text-[#79563a]">{t.visualSubtitle}</p>
        <div className="mx-auto mt-7 h-px w-28 bg-[#9f762e]/50" />
        <p className="mt-5 text-sm tracking-widest text-[#79563a]">{t.visualName}</p>
        <p className="mt-2 text-xs text-[#79563a]">{t.location}</p>
      </div>
    </div>
  );
}

export default function EducationPage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const t = content[lang];

  return (
    <>
      <SiteHeader lang={lang} onLanguageChange={setLang} />

      <main className="overflow-hidden bg-[#fff9eb] text-[#54201b]">

        {/* HERO */}
        <section className="relative border-b border-[#ead8b2] bg-[radial-gradient(ellipse_at_top_right,_#f3e4c2,_transparent_55%)]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e5c982] bg-[#fff1d4] px-4 py-2 text-sm font-bold text-[#9c6b22]">
                <Sparkles size={15} /> {t.heroTag}
              </span>
              <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                {t.heroTitle}
                <span className="mt-2 block text-[#9b1820]">{t.heroHighlight}</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#806c58] md:text-lg">{t.heroDesc}</p>
              <p className="mt-4 max-w-xl leading-8 text-[#806c58]">{t.heroDesc2}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#subjects" className="group inline-flex items-center gap-3 rounded-full bg-[#94151d] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#701017]">
                  {t.subjectsBtn} <ArrowRight size={18} />
                </a>
                <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-[#b98b3d] px-7 py-4 text-sm font-bold text-[#7d241d] transition hover:bg-[#fff0d2]">
                  {t.contactBtn} <ChevronRight size={17} />
                </Link>
              </div>
              <div className="mt-10 border-t border-[#e8d7b5] pt-6">
                <span className="text-xs font-bold tracking-widest text-[#a9782b]">{t.mainStudy}</span>
                <p className="mt-2 text-xl font-bold text-[#94151d]">{t.ved}</p>
              </div>
            </div>
            <EducationVisual t={t} />
          </div>
        </section>

        {/* PURPOSE */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div className="order-2 md:order-1"><EducationVisual t={t} /></div>
            <div className="order-1 md:order-2">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.purposeTag}</span>
              <h2 className="mt-4 text-3xl font-bold leading-snug md:text-4xl">
                {t.purposeTitle}<span className="text-[#a01820]"> {t.purposeHighlight}</span>
              </h2>
              <div className="mt-7 space-y-5 leading-8 text-[#806c58]">
                {t.purpose.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>
        </section>

        {/* SUBJECTS */}
        <section id="subjects" className="bg-[#f4ead5] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.curriculumTag}</span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">{t.curriculumTitle}</h2>
              <p className="mt-5 leading-8 text-[#806c58]">{t.curriculumDesc}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject, index) => {
                const Icon = subject.icon;
                return (
                  <article key={subject.title.en} className="group flex flex-col rounded-[25px] border border-[#e5d1a7] bg-[#fffaf0] p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#cda64f] hover:shadow-[0_20px_45px_rgba(80,40,15,0.12)]">
                    <div className="flex items-center justify-between">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-[#f2e4c6] text-[#94151d] transition group-hover:bg-[#94151d] group-hover:text-[#f5d477]">
                        <Icon size={27} />
                      </div>
                      <span className="text-sm font-bold tracking-widest text-[#bd9652]">0{index + 1}</span>
                    </div>
                    <span className="mt-7 text-xs font-bold tracking-widest text-[#ae7b2c]">{subject.subtitle[lang]}</span>
                    <h3 className="mt-2 text-2xl font-bold">{subject.title[lang]}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-[#806c58]">{subject.desc[lang]}</p>
                    <div className="my-6 h-px bg-[#eadcc0]" />
                    <h4 className="mb-4 text-sm font-bold text-[#7e241e]">{t.areas}</h4>
                    <ul className="space-y-3">
                      {subject.topics[lang].map((topic) => (
                        <li key={topic} className="flex items-start gap-2 text-sm text-[#806c58]">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#ad812e]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* BHAGWAT */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="relative overflow-hidden rounded-[30px] border border-[#e4ce9e] bg-gradient-to-r from-[#f4e6c7] to-[#fff5df] p-8 md:p-12">
            <div className="absolute -right-12 -top-20 size-64 rounded-full border border-[#c8a45f]/30" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5b] bg-white/60 px-4 py-2 text-xs font-bold tracking-widest text-[#95651e]">
                  <Clock size={14} /> {t.bhagwatTag}
                </span>
                <h2 className="mt-5 text-3xl font-bold md:text-4xl">{t.bhagwatTitle}</h2>
                <p className="mt-5 leading-8 text-[#806c58]">{t.bhagwatDesc}</p>
                <p className="mt-3 text-sm font-semibold text-[#94151d]">{t.bhagwatNote}</p>
              </div>
              <div className="flex size-32 shrink-0 items-center justify-center self-center rounded-full border border-[#cba75c] bg-[#fff8e7]/80 text-[#94151d] md:size-40">
                <BookMarked size={65} strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </section>

        {/* METHOD */}
        <section className="bg-[#f4ead5] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.methodTag}</span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">{t.methodTitle}</h2>
              <p className="mt-5 leading-8 text-[#806c58]">{t.methodDesc}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {methods.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.en} className="rounded-2xl border border-[#e5d1a7] bg-[#fffaf0] p-7 text-center transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#f2e4c6] text-[#94151d]"><Icon size={27} /></div>
                    <h3 className="mt-5 text-lg font-bold">{item[lang]}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#806c58]">{lang === "hi" ? item.hiText : item.enText}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.valuesTag}</span>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">{t.valuesTitle}</h2>
            <p className="mt-5 leading-8 text-[#806c58]">{t.valuesDesc}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.en} className="rounded-[24px] border border-[#ead8b2] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#f5e9cf] text-[#94151d]"><Icon size={29} /></div>
                  <h3 className="mt-5 text-xl font-bold">{value[lang]}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#806c58]}">{lang === "hi" ? value.hiText : value.enText}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* INSTITUTION */}
        <section className="border-y border-[#ead8b2] bg-[#fff3dc] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.institutionTag}</span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">{t.institutionTitle}</h2>
              <p className="mt-5 leading-8 text-[#806c58]">{t.institutionDesc}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[25px] border border-[#e5d1a7] bg-[#fffaf0] p-8 md:p-10">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#94151d] text-[#f5d477]"><Landmark size={28} /></div>
                <span className="mt-7 block text-xs font-bold tracking-widest text-[#ad7b2c]">{t.managedBy}</span>
                <h3 className="mt-3 text-2xl font-bold">श्री गुरु शरण वेद विद्या समिति</h3>
                <p className="mt-4 leading-8 text-[#806c58]">{t.committeeDesc}</p>
              </div>

              <div className="rounded-[25px] border border-[#e5d1a7] bg-[#fffaf0] p-8 md:p-10">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#94151d] text-[#f5d477]"><Award size={28} /></div>
                <span className="mt-7 block text-xs font-bold tracking-widest text-[#ad7b2c]">{t.recognition}</span>
                <h3 className="mt-3 text-2xl font-bold">महर्षि पतंजलि शिक्षण संस्थान, भोपाल</h3>
                <p className="mt-4 leading-8 text-[#806c58]">{t.recognitionDesc}</p>
              </div>
            </div>

            <div className="mt-7 rounded-[25px] border border-[#d9bd7b] bg-gradient-to-r from-[#f1e1bf] to-[#fff5df] p-8 text-center">
              <span className="text-xs font-bold tracking-widest text-[#a9782b]">{t.president}</span>
              <h3 className="mt-3 text-2xl font-bold text-[#94151d] md:text-3xl">वेदाचार्य रोशन शर्मा</h3>
              <p className="mt-2 text-sm text-[#806c58]">
                {lang === "hi" ? "अध्यक्ष, श्री गुरु शरण वेद विद्या समिति" : "President, Shri Guru Sharan Ved Vidya Samiti"}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">{t.faqTag}</span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.faqTitle}</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="group rounded-2xl border border-[#e5d1a7] bg-white p-6 transition open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-[#54201b]">
                  <span>{faq[lang]}</span>
                  <ChevronRight size={20} className="shrink-0 text-[#a9782b] transition group-open:rotate-90" />
                </summary>
                <p className="mt-5 border-t border-[#f0e4ce] pt-5 text-sm leading-8 text-[#806c58]">{lang === "hi" ? faq.hiA : faq.enA}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#570d12] px-6 py-20 text-center text-white md:py-28">
          <div className="absolute -left-24 -top-24 size-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -right-20 size-96 rounded-full border border-white/10" />
          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-[#d7b45c]/50 bg-white/5 text-[#e6bd52]"><GraduationCap size={32} /></div>
            <span className="mt-7 inline-block text-sm font-bold tracking-[0.2em] text-[#e6bd52]">{t.ctaTag}</span>
            <h2 className="mt-5 text-3xl font-bold leading-snug md:text-5xl">
              {t.ctaTitle}
              <span className="block text-[#edca77]">{t.ctaHighlight}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#e8d2bd]">{t.ctaDesc}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="inline-flex items-center gap-3 rounded-full bg-[#e6bd52] px-8 py-4 font-bold text-[#4b1a12] shadow-lg transition hover:-translate-y-1 hover:bg-[#f5d77f]">
                {t.contact} <ArrowRight size={18} />
              </Link>
              <Link href="/about-us" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
                {t.about}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
