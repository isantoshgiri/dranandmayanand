
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Flame,
  Music,
  Flower2,
  Users,
  GraduationCap,
  HandHeart,
  CalendarDays,
  ArrowRight,
  Sparkles,
  ScrollText,
  Sun,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "hi" | "en";

const content = {
  hi: {
    tag: "हमारी गतिविधियाँ",
    title: "ज्ञान, संस्कार और",
    highlight: "संस्कृति का संगम",
    intro:
      "गुरुकुल में शिक्षा के साथ-साथ विद्यार्थियों के सर्वांगीण विकास, आध्यात्मिक चेतना और भारतीय संस्कृति के संरक्षण को महत्व दिया जाता है।",
    explore: "गतिविधियाँ देखें",
    sectionTag: "गतिविधियों की झलक",
    sectionTitle: "हमारी प्रमुख गतिविधियाँ",
    activities: [
      {
        icon: BookOpen,
        title: "वैदिक अध्ययन एवं मंत्र पाठ",
        desc: "यजुर्वेद के मंत्रों का अध्ययन, शुद्ध उच्चारण और वैदिक ज्ञान की परंपरा से विद्यार्थियों को परिचित कराना।",
        category: "वैदिक शिक्षा",
      },
      {
        icon: Flame,
        title: "यज्ञ एवं वैदिक अनुष्ठान",
        desc: "वैदिक परंपराओं, यज्ञ और धार्मिक अनुष्ठानों के महत्व को समझना तथा उनसे जुड़े संस्कारों का अभ्यास।",
        category: "आध्यात्मिक",
      },
      {
        icon: Music,
        title: "भजन एवं स्तोत्र पाठ",
        desc: "भजन, स्तोत्र और प्रार्थनाओं के माध्यम से आध्यात्मिक भावनाओं और भारतीय परंपराओं से जुड़ाव।",
        category: "सांस्कृतिक",
      },
      {
        icon: Flower2,
        title: "पर्व एवं उत्सव आयोजन",
        desc: "भारतीय त्योहारों, धार्मिक पर्वों और विशेष अवसरों को पारंपरिक उत्साह एवं सांस्कृतिक मूल्यों के साथ मनाना।",
        category: "उत्सव",
      },
      {
        icon: GraduationCap,
        title: "शास्त्र एवं ज्ञान चर्चा",
        desc: "धार्मिक ग्रंथों, भारतीय ज्ञान परंपरा और जीवन मूल्यों से जुड़े विषयों पर अध्ययन एवं चर्चा।",
        category: "ज्ञान-विमर्श",
      },
      {
        icon: HandHeart,
        title: "सेवा एवं सामाजिक संस्कार",
        desc: "सेवा, सहयोग, विनम्रता और समाज के प्रति जिम्मेदारी जैसे मूल्यों को जीवन में अपनाने की प्रेरणा।",
        category: "सेवा",
      },
      {
        icon: Users,
        title: "सामूहिक कार्यक्रम",
        desc: "समूह में सहभागिता, आपसी सहयोग और सामूहिक जिम्मेदारी की भावना को प्रोत्साहित करने वाले आयोजन।",
        category: "सहभागिता",
      },
      {
        icon: ScrollText,
        title: "धार्मिक एवं सांस्कृतिक ज्ञान",
        desc: "भारतीय संस्कृति, परंपराओं, धार्मिक इतिहास और प्रेरणादायक प्रसंगों से परिचय।",
        category: "संस्कृति",
      },
    ],
    valuesTag: "हमारा उद्देश्य",
    valuesTitle: "हर गतिविधि में संस्कार और सीख",
    valuesDesc:
      "हमारा प्रयास है कि विद्यार्थियों को ज्ञान के साथ अच्छे विचार, अनुशासन, आत्मविश्वास और जीवन के श्रेष्ठ मूल्य प्राप्त हों।",
    values: [
      ["ज्ञान", "अध्ययन और समझ का विकास"],
      ["संस्कार", "श्रेष्ठ आचरण और जीवन मूल्य"],
      ["सहभागिता", "मिलकर सीखना और आगे बढ़ना"],
      ["सेवा", "समाज के प्रति जिम्मेदारी"],
    ],
    quote: "सा विद्या या विमुक्तये",
    quoteDesc: "वही विद्या है जो हमें अज्ञान से मुक्त करे।",
    ctaTitle: "हमारे गुरुकुल से जुड़ें",
    ctaDesc:
      "गुरुकुल की गतिविधियों, शिक्षा और परंपराओं के बारे में अधिक जानने के लिए हमसे संपर्क करें।",
    ctaButton: "हमसे संपर्क करें",
  },

  en: {
    tag: "OUR ACTIVITIES",
    title: "A Blend of Knowledge,",
    highlight: "Values and Culture",
    intro:
      "Along with education, our Gurukul values the holistic development of students, spiritual awareness and preservation of Indian culture.",
    explore: "Explore Activities",
    sectionTag: "A GLIMPSE OF OUR ACTIVITIES",
    sectionTitle: "Our Key Activities",
    activities: [
      {
        icon: BookOpen,
        title: "Vedic Studies & Recitation",
        desc: "Learning Yajurveda mantras, correct pronunciation and the traditional foundations of Vedic knowledge.",
        category: "Vedic Education",
      },
      {
        icon: Flame,
        title: "Yajna & Vedic Rituals",
        desc: "Understanding the importance of Vedic traditions, yajna and religious rituals.",
        category: "Spiritual",
      },
      {
        icon: Music,
        title: "Bhajans & Stotra Recitation",
        desc: "Connecting with spiritual values and Indian traditions through devotional songs, prayers and stotras.",
        category: "Cultural",
      },
      {
        icon: Flower2,
        title: "Festivals & Celebrations",
        desc: "Celebrating Indian festivals, religious occasions and special days with traditional enthusiasm.",
        category: "Celebrations",
      },
      {
        icon: GraduationCap,
        title: "Scriptural Learning & Discussions",
        desc: "Learning and discussing religious texts, Indian knowledge traditions and values of life.",
        category: "Knowledge",
      },
      {
        icon: HandHeart,
        title: "Service & Social Values",
        desc: "Encouraging service, cooperation, humility and a sense of responsibility towards society.",
        category: "Service",
      },
      {
        icon: Users,
        title: "Group Activities",
        desc: "Encouraging participation, teamwork and a sense of shared responsibility.",
        category: "Participation",
      },
      {
        icon: ScrollText,
        title: "Religious & Cultural Knowledge",
        desc: "Discovering Indian culture, traditions, religious history and inspiring stories.",
        category: "Culture",
      },
    ],
    valuesTag: "OUR PURPOSE",
    valuesTitle: "Learning and Values in Every Activity",
    valuesDesc:
      "Our effort is to help students develop knowledge, positive thinking, discipline, confidence and strong values of life.",
    values: [
      ["Knowledge", "Growth through learning and understanding"],
      ["Values", "Good conduct and strong principles"],
      ["Participation", "Learning and growing together"],
      ["Service", "Responsibility towards society"],
    ],
    quote: "सा विद्या या विमुक्तये",
    quoteDesc: "True knowledge liberates us from ignorance.",
    ctaTitle: "Connect With Our Gurukul",
    ctaDesc:
      "Contact us to learn more about Gurukul activities, education and traditions.",
    ctaButton: "Contact Us",
  },
};

const valueIcons = [BookOpen, Flower2, Users, HandHeart];

export default function ActivitiesPage() {
  const [lang, setLang] = useState<Lang>("hi");
  const t = content[lang];

  return (
    <>
      <SiteHeader lang={lang} onLanguageChange={setLang} />

      <main className="overflow-hidden bg-[#fbf7ef] text-[#35251b]">

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#4b171b] px-6 py-24 text-white md:py-32">

          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#d5ad69]/30" />
          <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#d5ad69]/30" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-[#d5ad69]/20" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-semibold tracking-[0.3em] text-[#dfbd7b]">
                {t.tag}
              </p>

              <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
                {t.title}
                <span className="mt-2 block text-[#e3bd78]">
                  {t.highlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#f1e3d0] md:text-lg">
                {t.intro}
              </p>

              <a
                href="#activities-list"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d5ad69] px-7 py-4 text-sm font-semibold text-[#4b171b] transition hover:bg-[#e8c98f]"
              >
                <span>{t.explore}</span>
                <ArrowRight size={17} stroke="#4b171b" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="flex aspect-square items-center justify-center rounded-full border border-[#d5ad69]/50 bg-gradient-to-br from-[#865348] to-[#321216] p-8">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#d5ad69]/40 text-center">
                  <Sparkles size={48} className="text-[#e3bd78]" />
                  <p className="mt-7 text-3xl font-semibold text-[#f5e4c5]">
                    भारतीय संस्कृति
                  </p>
                  <p className="mt-3 text-lg text-[#e3bd78]">
                    ज्ञान • संस्कार • सेवा
                  </p>
                  <p className="mt-5 text-xs tracking-[0.25em] text-[#ead9c5]">
                    LEARN • PRACTICE • GROW
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ACTIVITIES GRID */}
        <section id="activities-list" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-14 text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
                {t.sectionTag}
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#4b171b] md:text-5xl">
                {t.sectionTitle}
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#c49a58]" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.activities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
                    className="group rounded-2xl border border-[#e5d7c3] bg-[#fffdf8] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4b171b] text-[#e5c58b] transition group-hover:bg-[#d5ad69] group-hover:text-[#4b171b]">
                      <Icon size={26} />
                    </div>

                    <p className="mt-6 text-xs font-semibold tracking-wider text-[#a47b42]">
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[#4b171b]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#796858]">
                      {item.desc}
                    </p>

                    <div className="mt-6 h-[2px] w-12 bg-[#c49a58] transition-all group-hover:w-20" />
                  </motion.div>
                );
              })}
            </div>

          </div>
        </section>

        {/* PURPOSE */}
        <section className="bg-[#f1e9dc] px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
                {t.valuesTag}
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#4b171b] md:text-5xl">
                {t.valuesTitle}
              </h2>

              <p className="mt-6 text-base leading-8 text-[#796858]">
                {t.valuesDesc}
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.values.map((item, index) => {
                const Icon = valueIcons[index];

                return (
                  <div
                    key={item[0]}
                    className="rounded-2xl border border-[#e5d7c3] bg-[#fffdf8] p-8 text-center"
                  >
                    <Icon size={36} className="mx-auto text-[#b28a4d]" />

                    <h3 className="mt-5 text-xl font-semibold text-[#4b171b]">
                      {item[0]}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#796858]">
                      {item[1]}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* QUOTE SECTION */}
        <section className="bg-[#4b171b] px-6 py-24 text-center text-white">
          <div className="mx-auto max-w-4xl">

            <Sun size={42} className="mx-auto text-[#e3bd78]" />

            <h2 className="mt-7 text-3xl font-semibold text-[#f5e4c5] md:text-5xl">
              {t.quote}
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 bg-[#d5ad69]" />

            <p className="mt-6 text-base leading-8 text-[#ead9c5] md:text-lg">
              {t.quoteDesc}
            </p>

          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#e4d4bb] bg-[#f3eadb] px-7 py-16 text-center md:px-16">

            <CalendarDays size={42} className="mx-auto text-[#a47b42]" />

            <h2 className="mt-6 text-3xl font-semibold text-[#4b171b] md:text-4xl">
              {t.ctaTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#796858]">
              {t.ctaDesc}
            </p>

            <a
              href="/#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#4b171b] px-8 py-4 text-sm font-semibold transition hover:bg-[#6b292d]"
            >
              <span className="text-white">{t.ctaButton}</span>
              <ArrowRight size={17} stroke="white" />
            </a>

          </div>
        </section>

      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
