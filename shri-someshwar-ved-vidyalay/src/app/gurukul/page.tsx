
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Sun,
  Heart,
  Users,
  Flower2,
  HandHeart,
  Music,
  ArrowRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "hi" | "en";

const content = {
  hi: {
    tag: "गुरुकुल जीवन",
    title: "जहाँ शिक्षा के साथ",
    titleHighlight: "संस्कार भी मिलते हैं",
    intro:
      "गुरुकुल केवल शिक्षा प्राप्त करने का स्थान नहीं, बल्कि जीवन को समझने, अनुशासन अपनाने और भारतीय संस्कृति से जुड़ने की एक पवित्र परंपरा है।",
    explore: "गुरुकुल जीवन जानें",
    sections: [
      {
        number: "01",
        icon: Sun,
        title: "प्रार्थना एवं आध्यात्मिक वातावरण",
        desc: "दिन की शुरुआत प्रार्थना, सकारात्मक विचारों और आध्यात्मिक वातावरण के साथ होती है। इससे विद्यार्थियों में एकाग्रता और आत्मअनुशासन का विकास होता है।",
      },
      {
        number: "02",
        icon: BookOpen,
        title: "वैदिक अध्ययन",
        desc: "विद्यार्थियों को यजुर्वेद सहित वैदिक ज्ञान, मंत्रों के उच्चारण और शास्त्रीय परंपराओं का अध्ययन कराया जाता है।",
      },
      {
        number: "03",
        icon: Users,
        title: "गुरु-शिष्य परंपरा",
        desc: "गुरु के मार्गदर्शन में विद्यार्थी ज्ञान के साथ विनम्रता, सम्मान, सेवा और जीवन के मूल्यों को सीखते हैं।",
      },
      {
        number: "04",
        icon: Heart,
        title: "अनुशासन एवं संस्कार",
        desc: "गुरुकुल जीवन में अनुशासन, सदाचार, स्वच्छता, समय का सदुपयोग और बड़ों के प्रति सम्मान को महत्व दिया जाता है।",
      },
      {
        number: "05",
        icon: HandHeart,
        title: "सेवा एवं सहयोग",
        desc: "विद्यार्थियों को सेवा, सहयोग और सामूहिक जिम्मेदारी का महत्व समझाया जाता है।",
      },
      {
        number: "06",
        icon: Music,
        title: "सांस्कृतिक गतिविधियाँ",
        desc: "भारतीय संस्कृति, परंपराओं, धार्मिक उत्सवों और सांस्कृतिक गतिविधियों के माध्यम से विद्यार्थियों को अपनी विरासत से जोड़ा जाता है।",
      },
    ],
    valuesTag: "हमारे जीवन मूल्य",
    valuesTitle: "शिक्षा से आगे, जीवन निर्माण की ओर",
    values: [
      ["ज्ञान", "ज्ञान और अध्ययन के प्रति समर्पण"],
      ["विनम्रता", "व्यवहार में सरलता और नम्रता"],
      ["अनुशासन", "नियमितता और आत्मसंयम"],
      ["सेवा", "दूसरों के प्रति सहयोग और सद्भाव"],
    ],
    traditionTag: "हमारी परंपरा",
    traditionTitle: "गुरु के सानिध्य में जीवन का निर्माण",
    traditionDesc:
      "गुरुकुल की परंपरा में शिक्षा का उद्देश्य केवल पुस्तकीय ज्ञान देना नहीं, बल्कि विद्यार्थियों के व्यक्तित्व, विचारों और आचरण का विकास करना है। यहाँ ज्ञान, संस्कार और सेवा को जीवन का अभिन्न हिस्सा माना जाता है।",
    ctaTitle: "गुरुकुल जीवन को और करीब से जानें",
    ctaDesc:
      "हमारे गुरुकुल, शिक्षा पद्धति और गतिविधियों के बारे में अधिक जानकारी प्राप्त करें।",
    ctaButton: "हमसे संपर्क करें",
  },

  en: {
    tag: "LIFE AT GURUKUL",
    title: "Where Education Meets",
    titleHighlight: "Values and Culture",
    intro:
      "A Gurukul is more than a place of learning. It is a traditional way of life that nurtures discipline, wisdom, character and a connection with Indian culture.",
    explore: "Explore Gurukul Life",
    sections: [
      {
        number: "01",
        icon: Sun,
        title: "Prayer & Spiritual Environment",
        desc: "The day begins with prayer, positive thoughts and a spiritual atmosphere that encourages focus and self-discipline.",
      },
      {
        number: "02",
        icon: BookOpen,
        title: "Vedic Studies",
        desc: "Students learn Yajurveda, Vedic knowledge, correct mantra recitation and traditional subjects.",
      },
      {
        number: "03",
        icon: Users,
        title: "Guru-Shishya Tradition",
        desc: "Under the guidance of their Guru, students learn knowledge, humility, respect, service and essential values of life.",
      },
      {
        number: "04",
        icon: Heart,
        title: "Discipline & Values",
        desc: "Discipline, good conduct, cleanliness, respect for elders and responsible use of time are important aspects of Gurukul life.",
      },
      {
        number: "05",
        icon: HandHeart,
        title: "Service & Cooperation",
        desc: "Students are encouraged to understand the importance of service, cooperation and shared responsibility.",
      },
      {
        number: "06",
        icon: Music,
        title: "Cultural Activities",
        desc: "Festivals, traditions and cultural activities help students stay connected with India's rich heritage.",
      },
    ],
    valuesTag: "OUR VALUES",
    valuesTitle: "Beyond Education, Towards Character Building",
    values: [
      ["Knowledge", "Dedication towards learning and wisdom"],
      ["Humility", "Simplicity and respect in conduct"],
      ["Discipline", "Regularity and self-control"],
      ["Service", "Cooperation and goodwill towards others"],
    ],
    traditionTag: "OUR TRADITION",
    traditionTitle: "Building Character Under the Guidance of a Guru",
    traditionDesc:
      "The purpose of education in the Gurukul tradition goes beyond textbooks. It nurtures a student's personality, thoughts and conduct. Knowledge, values and service are considered essential parts of life.",
    ctaTitle: "Discover the Gurukul Way of Life",
    ctaDesc:
      "Learn more about our Gurukul, teaching approach and activities.",
    ctaButton: "Contact Us",
  },
};

const valueIcons = [BookOpen, Flower2, Sparkles, HandHeart];

export default function GurukulPage() {
  const [lang, setLang] = useState<Lang>("hi");
  const t = content[lang];

  return (
    <>
      <SiteHeader lang={lang} onLanguageChange={setLang} />

      <main className="overflow-hidden bg-[#fbf7ef] text-[#35251b]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#4b171b] px-6 py-24 text-white md:min-h-[650px]">

          <div className="absolute inset-0 opacity-20">
            <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full border border-[#d5ad69]" />
            <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full border border-[#d5ad69]" />
            <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-[#d5ad69]" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-[#dfbd7b]">
                {t.tag}
              </p>

              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                {t.title}
                <span className="mt-2 block text-[#e3bd78]">
                  {t.titleHighlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#f1e3d0] md:text-lg">
                {t.intro}
              </p>

              <a
                href="#gurukul-routine"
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
              className="relative"
            >
              <div className="aspect-[4/4.5] overflow-hidden rounded-t-full border border-[#d5ad69]/50 bg-[#6b3430] p-3">
                <div className="flex h-full items-center justify-center rounded-t-full border border-[#d5ad69]/40 bg-gradient-to-b from-[#865348] to-[#3d171b]">
                  <div className="px-8 text-center">
                    <Flower2 className="mx-auto mb-5 text-[#e3bd78]" size={58} />
                    <p className="text-3xl font-semibold text-[#f5e4c5]">
                      विद्या ददाति विनयम्
                    </p>
                    <p className="mt-4 text-sm tracking-widest text-[#e3bd78]">
                      KNOWLEDGE • VALUES • CULTURE
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-full border border-[#d5ad69] bg-[#fbf7ef] px-6 py-4 text-sm font-semibold text-[#4b171b] shadow-xl">
                संस्कार • साधना • शिक्षा
              </div>
            </motion.div>

          </div>
        </section>

        {/* INTRO SECTION */}
        <section id="gurukul-routine" className="px-6 py-24">
          <div className="mx-auto max-w-4xl text-center">

            <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
              {lang === "hi" ? "गुरुकुल की विशेषता" : "THE GURUKUL WAY"}
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-snug text-[#4b171b] md:text-5xl">
              {lang === "hi"
                ? "एक ऐसा वातावरण, जहाँ जीवन को दिशा मिलती है"
                : "An Environment That Gives Direction to Life"}
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#c49a58]" />

            <p className="mt-7 text-base leading-8 text-[#796858] md:text-lg">
              {lang === "hi"
                ? "गुरुकुल का जीवन अध्ययन, साधना, अनुशासन और सामूहिक जीवन के अनुभवों से जुड़ा होता है। प्रत्येक गतिविधि का उद्देश्य विद्यार्थियों में अच्छे विचारों और श्रेष्ठ आचरण का विकास करना है।"
                : "Life at a Gurukul brings together learning, spiritual practice, discipline and shared experiences. Every activity aims to encourage positive thinking and good conduct among students."}
            </p>

          </div>
        </section>

        {/* LIFE SECTIONS */}
        <section className="bg-[#f1e9dc] px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-14 text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
                {lang === "hi" ? "जीवन की झलकियाँ" : "A GLIMPSE OF LIFE"}
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#4b171b] md:text-5xl">
                {lang === "hi"
                  ? "गुरुकुल जीवन के प्रमुख आयाम"
                  : "The Pillars of Gurukul Life"}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {t.sections.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.07 }}
                    className="group rounded-2xl border border-[#e5d7c3] bg-[#fffdf8] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">

                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4b171b] text-[#e5c58b]">
                        <Icon size={25} />
                      </div>

                      <span className="text-3xl font-light text-[#dfd1bd]">
                        {item.number}
                      </span>

                    </div>

                    <h3 className="mt-7 text-xl font-semibold text-[#4b171b]">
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

        {/* VALUES SECTION */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
                {t.valuesTag}
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#4b171b] md:text-5xl">
                {t.valuesTitle}
              </h2>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.values.map((item, index) => {
                const Icon = valueIcons[index];

                return (
                  <div
                    key={item[0]}
                    className="rounded-2xl border border-[#e9ddca] bg-white p-7 text-center"
                  >
                    <Icon className="mx-auto text-[#b28a4d]" size={34} />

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

        {/* GURU SHISHYA TRADITION */}
        <section className="bg-[#4b171b] px-6 py-24 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

            <div className="flex aspect-[5/4] items-center justify-center rounded-2xl border border-[#d5ad69]/40 bg-gradient-to-br from-[#77463c] to-[#321216] p-10">
              <div className="text-center">
                <GraduationCap className="mx-auto text-[#e3bd78]" size={64} />

                <p className="mt-6 text-4xl font-semibold text-[#f2dfbd]">
                  गुरुर्ब्रह्मा गुरुर्विष्णुः
                </p>

                <p className="mt-4 text-xs tracking-[0.25em] text-[#dfbd7b]">
                  GURU SHISHYA PARAMPARA
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-[0.25em] text-[#dfbd7b]">
                {t.traditionTag}
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-snug md:text-5xl">
                {t.traditionTitle}
              </h2>

              <p className="mt-7 text-base leading-8 text-[#ead9c5]">
                {t.traditionDesc}
              </p>

              <div className="mt-8 h-1 w-20 bg-[#d5ad69]" />
            </div>

          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#e4d4bb] bg-[#f3eadb] px-7 py-16 text-center md:px-16">

            <Flower2 className="mx-auto text-[#a47b42]" size={42} />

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
