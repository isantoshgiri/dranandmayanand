
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Heart,
  Landmark,
  ArrowRight,
  MessageCircle,
  Quote,
  Sparkles,
  ShieldCheck,
  Flower2,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "hi" | "en";

export default function AdhyakshaPage() {
  const [lang, setLang] = useState<Lang>("hi");
  const [photoError, setPhotoError] = useState(false);

  const content = {
    hi: {
      eyebrow: "हमारा नेतृत्व",
      heroTitle: "नेतृत्व, संस्कार और सेवा",
      heroSubtitle: "श्री सोमेश्वर वेद विद्यालय, उज्जैन",
      profileLabel: "अध्यक्ष परिचय",
      name: "वेदाचार्य रोशन शर्मा",
      designation: "अध्यक्ष",
      samiti: "श्री गुरु शरण वेद विद्या समिति",
      intro:
        "श्री सोमेश्वर वेद विद्यालय के मार्गदर्शन एवं संचालन में अध्यक्ष की महत्वपूर्ण भूमिका है। वैदिक शिक्षा, भारतीय संस्कृति और सनातन संस्कारों की परंपरा को आगे बढ़ाने का संकल्प हमारी संस्था के कार्यों का आधार है।",
      profileNote: "वैदिक शिक्षा एवं भारतीय संस्कृति के प्रति समर्पित",
      messageLabel: "अध्यक्षीय संदेश",
      messageTitle: "हमारा संकल्प, हमारी प्रेरणा",
      message:
        "भारतीय संस्कृति और वैदिक ज्ञान हमारी अमूल्य धरोहर हैं। गुरुकुल परंपरा केवल शिक्षा देने का माध्यम नहीं, बल्कि जीवन में अनुशासन, संस्कार, सेवा और ज्ञान का भाव विकसित करने की परंपरा है। हमारा प्रयास है कि आने वाली पीढ़ियाँ वैदिक ज्ञान के साथ जीवन के श्रेष्ठ मूल्यों को भी समझें और अपनाएँ।",
      valuesLabel: "हमारी प्राथमिकताएँ",
      valuesTitle: "हमारे कार्यों के प्रमुख आधार",
      valuesSubtitle:
        "एक श्रेष्ठ और संस्कारित समाज के निर्माण की दिशा में हमारे प्रमुख उद्देश्य।",
      values: [
        {
          icon: BookOpen,
          title: "वैदिक शिक्षा",
          desc: "वेदों एवं शास्त्रों के अध्ययन की परंपरा को आगे बढ़ाना।",
        },
        {
          icon: Heart,
          title: "सेवा एवं संस्कार",
          desc: "विद्यार्थियों में सेवा, सद्भाव और अच्छे संस्कार विकसित करना।",
        },
        {
          icon: Landmark,
          title: "भारतीय संस्कृति",
          desc: "भारतीय परंपराओं, ज्ञान और सांस्कृतिक मूल्यों का संरक्षण।",
        },
        {
          icon: GraduationCap,
          title: "समग्र विकास",
          desc: "विद्यार्थियों के ज्ञान, व्यक्तित्व और जीवन मूल्यों का विकास।",
        },
      ],
      quote: "सा विद्या या विमुक्तये",
      quoteText: "विद्या वही है जो हमें अज्ञान से मुक्त करे।",
      ctaTitle: "वैदिक परंपरा से जुड़ें",
      ctaDesc:
        "श्री सोमेश्वर वेद विद्यालय के कार्यों, उद्देश्यों एवं गतिविधियों के बारे में अधिक जानने के लिए हमसे संपर्क करें।",
      ctaButton: "हमसे संपर्क करें",
      photoFallback: "वेदाचार्य रोशन शर्मा",
      photoSub: "अध्यक्ष",
      institutionLabel: "संबद्ध संस्था",
    },
    en: {
      eyebrow: "OUR LEADERSHIP",
      heroTitle: "Leadership, Values & Service",
      heroSubtitle: "Shri Someshwar Ved Vidyalaya, Ujjain",
      profileLabel: "CHAIRPERSON PROFILE",
      name: "Vedacharya Roshan Sharma",
      designation: "Chairperson",
      samiti: "Shri Guru Sharan Ved Vidya Samiti",
      intro:
        "The Chairperson plays an important role in guiding and supporting Shri Someshwar Ved Vidyalaya. The institution's work is rooted in its commitment to Vedic education, Indian culture, and traditional values.",
      profileNote: "Dedicated to Vedic education and Indian culture",
      messageLabel: "MESSAGE FROM THE CHAIRPERSON",
      messageTitle: "Our Commitment & Inspiration",
      message:
        "Indian culture and Vedic knowledge are our invaluable heritage. The Gurukul tradition is not merely a way of imparting education; it is a tradition of developing discipline, values, service, and knowledge in life. Our effort is to help future generations understand and embrace the finest values of life along with Vedic knowledge.",
      valuesLabel: "OUR PRIORITIES",
      valuesTitle: "The Foundations of Our Work",
      valuesSubtitle:
        "Our key objectives towards building a knowledgeable and value-driven society.",
      values: [
        {
          icon: BookOpen,
          title: "Vedic Education",
          desc: "Preserving and advancing the tradition of studying the Vedas and scriptures.",
        },
        {
          icon: Heart,
          title: "Service & Values",
          desc: "Encouraging service, harmony, and good values among students.",
        },
        {
          icon: Landmark,
          title: "Indian Culture",
          desc: "Preserving Indian traditions, knowledge, and cultural values.",
        },
        {
          icon: GraduationCap,
          title: "Holistic Development",
          desc: "Supporting students' knowledge, personality, and life values.",
        },
      ],
      quote: "सा विद्या या विमुक्तये",
      quoteText: "True knowledge is that which liberates us.",
      ctaTitle: "Connect with Vedic Traditions",
      ctaDesc:
        "Contact us to learn more about the work, vision, and activities of Shri Someshwar Ved Vidyalaya.",
      ctaButton: "Contact Us",
      photoFallback: "Vedacharya Roshan Sharma",
      photoSub: "Chairperson",
      institutionLabel: "Associated Institution",
    },
  };

  const t = content[lang];

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf7f0] text-[#351719]">
      <SiteHeader
        lang={lang}
        onLanguageChange={(newLang) => setLang(newLang)}
      />

      {/* PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-[#faf7f0] px-5 py-16 md:px-10 md:py-24">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#d5ad69]/30" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full border border-[#d5ad69]/30" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d5ad69]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 md:order-1"
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#d5ad69]/50 bg-[#f3eadb] px-5 py-2">
              <span className="h-2 w-2 rounded-full bg-[#a77b3e]" />
              <span className="text-xs font-bold tracking-[0.18em] text-[#8c632d]">
                {t.eyebrow}
              </span>
            </div>

            <p className="text-sm font-semibold tracking-widest text-[#a77b3e]">
              {t.heroSubtitle}
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight text-[#4b171b] md:text-6xl">
              {t.name}
            </h1>

            <div className="mt-5 flex items-center gap-4">
              <div className="h-[2px] w-14 bg-[#d5ad69]" />
              <span className="text-lg font-semibold text-[#a77b3e]">
                {t.designation}
              </span>
            </div>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#806c58]">
              {t.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl bg-[#4b171b] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#67242a]"
              >
                <span className="text-white">
                  {t.ctaButton}
                </span>
                <ArrowRight size={18} className="text-white" />
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm text-[#806c58]">
              <ShieldCheck size={21} className="shrink-0 text-[#a77b3e]" />
              <span>{t.profileNote}</span>
            </div>
          </motion.div>

          {/* RIGHT PHOTO */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <div className="relative mx-auto w-full max-w-[430px]">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-[30px] border-2 border-[#d5ad69]" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-[#eadcc7] shadow-2xl">
                {!photoError ? (
                  <img
                    src="/images/adhyaksha.jpg"
                    alt={t.name}
                    onError={() => setPhotoError(true)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#eee2ce] to-[#d8bd91] p-8 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#a77b3e]/50 bg-[#faf7f0]/70 text-[#8c632d] shadow-inner">
                      <GraduationCap size={55} strokeWidth={1.3} />
                    </div>
                    <h3 className="mt-7 text-xl font-bold text-[#4b171b]">
                      {t.photoFallback}
                    </h3>
                    <p className="mt-2 text-sm text-[#806c58]">
                      {t.photoSub}
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#351719]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#e6c78f]">
                    {t.designation}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">
                    {t.name}
                  </h2>
                  <p className="mt-2 text-sm text-white/75">
                    {t.samiti}
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-7 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#faf7f0] bg-[#d5ad69] text-[#4b171b] shadow-lg">
                <Flower2 size={34} strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROFILE DETAILS */}
      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl border border-[#eadfce] bg-white p-8 shadow-sm md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6eddf] text-[#8c632d]">
                <Landmark size={28} />
              </div>

              <span className="text-xs font-bold tracking-[0.2em] text-[#a77b3e]">
                {t.profileLabel}
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#4b171b] md:text-4xl">
                {t.name}
              </h2>

              <p className="mt-3 text-lg font-semibold text-[#a77b3e]">
                {t.designation}
              </p>

              <div className="my-7 h-px w-20 bg-[#d5ad69]" />

              <p className="text-base leading-8 text-[#806c58]">
                {t.intro}
              </p>

              <div className="mt-8 rounded-2xl bg-[#faf7f0] p-5">
                <p className="text-xs font-medium text-[#a18c74]">
                  {t.institutionLabel}
                </p>
                <p className="mt-2 font-bold text-[#4b171b]">
                  {t.samiti}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center md:text-left"
          >
            <span className="text-sm font-bold tracking-[0.2em] text-[#a77b3e]">
              {t.eyebrow}
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#4b171b] md:text-4xl">
              {t.messageTitle}
            </h2>

            <p className="mt-6 text-base leading-9 text-[#806c58]">
              {t.message}
            </p>

            <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
              <div className="h-1 w-12 rounded-full bg-[#d5ad69]" />
              <span className="text-sm font-semibold text-[#a77b3e]">
                {t.name}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAIRPERSON MESSAGE */}
      <section className="relative overflow-hidden bg-[#f1e9dc] px-5 py-20 md:px-10 md:py-24">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#d5ad69]/40" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4b171b] text-[#e6c78f] shadow-lg">
            <Quote size={30} />
          </div>

          <span className="text-xs font-bold tracking-[0.22em] text-[#a77b3e]">
            {t.messageLabel}
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#4b171b] md:text-4xl">
            {t.messageTitle}
          </h2>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#d5ad69]" />

          <p className="mt-9 text-base leading-9 text-[#6f5b4c] md:text-lg md:leading-10">
            “{t.message}”
          </p>

          <div className="mt-9">
            <p className="text-lg font-bold text-[#4b171b]">
              {t.name}
            </p>
            <p className="mt-1 text-sm text-[#8c745c]">
              {t.designation}
            </p>
          </div>
        </motion.div>
      </section>

      {/* VALUES SECTION */}
      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold tracking-[0.22em] text-[#a77b3e]">
              {t.valuesLabel}
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#4b171b] md:text-4xl">
              {t.valuesTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#806c58] md:text-base">
              {t.valuesSubtitle}
            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#d5ad69]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-[#eadfce] bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6eddf] text-[#8c632d] transition-colors group-hover:bg-[#4b171b] group-hover:text-[#e6c78f]">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#4b171b]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#806c58]">
                    {item.desc}
                  </p>

                  <div className="mt-6 h-px w-12 bg-[#d5ad69] transition-all group-hover:w-20" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SANSKRIT QUOTE */}
      <section className="relative overflow-hidden bg-[#4b171b] px-5 py-20 text-center text-white">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-10">
          <div className="absolute left-10 top-10 h-40 w-40 rounded-full border border-[#e6c78f]" />
          <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full border border-[#e6c78f]" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <Flower2 className="mx-auto mb-6 text-[#d5ad69]" size={35} />

          <h2 className="text-3xl font-bold text-[#e6c78f] md:text-5xl">
            {t.quote}
          </h2>

          <p className="mt-5 text-base text-white/75 md:text-lg">
            {t.quoteText}
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#d5ad69]" />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-5xl rounded-[28px] bg-[#f1e9dc] px-7 py-14 text-center md:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4b171b] text-[#e6c78f]">
            <Heart size={26} />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-[#4b171b] md:text-4xl">
            {t.ctaTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#806c58] md:text-base">
            {t.ctaDesc}
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#4b171b] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#67242a]"
          >
            <MessageCircle size={18} className="text-white" />
            <span className="text-white">{t.ctaButton}</span>
            <ArrowRight size={18} className="text-white" />
          </a>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </main>
  );
}
