
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Images,
  X,
  ArrowRight,
  Camera,
  Flower2,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "hi" | "en";

const photos = [
  {
    id: 1,
    src: "/images/gallery-1.jpg",
    category: "vedic",
    titleHi: "वैदिक अध्ययन",
    titleEn: "Vedic Studies",
  },
  {
    id: 2,
    src: "/images/gallery-2.jpg",
    category: "life",
    titleHi: "गुरुकुल जीवन",
    titleEn: "Life at Gurukul",
  },
  {
    id: 3,
    src: "/images/gallery-3.jpg",
    category: "events",
    titleHi: "विशेष कार्यक्रम",
    titleEn: "Special Events",
  },
  {
    id: 4,
    src: "/images/gallery-4.jpg",
    category: "festivals",
    titleHi: "पर्व एवं उत्सव",
    titleEn: "Festivals & Celebrations",
  },
  {
    id: 5,
    src: "/images/gallery-5.jpg",
    category: "vedic",
    titleHi: "मंत्र एवं शास्त्र अध्ययन",
    titleEn: "Mantra & Scripture Studies",
  },
  {
    id: 6,
    src: "/images/gallery-6.jpg",
    category: "life",
    titleHi: "गुरुकुल की झलक",
    titleEn: "A Glimpse of Gurukul",
  },
  {
    id: 7,
    src: "/images/gallery-7.jpg",
    category: "events",
    titleHi: "सामूहिक गतिविधियाँ",
    titleEn: "Group Activities",
  },
  {
    id: 8,
    src: "/images/gallery-8.jpg",
    category: "festivals",
    titleHi: "धार्मिक आयोजन",
    titleEn: "Religious Celebrations",
  },
];

const content = {
  hi: {
    tag: "चित्र संग्रह",
    title: "गुरुकुल की यादगार",
    highlight: "झलकियाँ",
    intro:
      "हमारे गुरुकुल के जीवन, वैदिक अध्ययन, सांस्कृतिक परंपराओं और विभिन्न आयोजनों की कुछ विशेष झलकियाँ।",
    all: "सभी",
    vedic: "वैदिक अध्ययन",
    life: "गुरुकुल जीवन",
    events: "कार्यक्रम",
    festivals: "पर्व एवं उत्सव",
    sectionTag: "हमारी स्मृतियाँ",
    sectionTitle: "तस्वीरों में गुरुकुल की यात्रा",
    empty: "इस श्रेणी में अभी कोई तस्वीर उपलब्ध नहीं है।",
    ctaTitle: "गुरुकुल की और झलकियाँ देखना चाहते हैं?",
    ctaDesc:
      "हमारे गुरुकुल की गतिविधियों और कार्यक्रमों के बारे में अधिक जानने के लिए हमसे जुड़ें।",
    ctaButton: "हमसे संपर्क करें",
  },
  en: {
    tag: "PHOTO GALLERY",
    title: "Memorable Moments",
    highlight: "of Gurukul",
    intro:
      "Explore glimpses of Gurukul life, Vedic studies, cultural traditions and special events.",
    all: "All",
    vedic: "Vedic Studies",
    life: "Gurukul Life",
    events: "Events",
    festivals: "Festivals",
    sectionTag: "OUR MEMORIES",
    sectionTitle: "The Gurukul Journey in Pictures",
    empty: "No photographs are available in this category yet.",
    ctaTitle: "Want to See More of Our Gurukul?",
    ctaDesc:
      "Connect with us to learn more about Gurukul activities and events.",
    ctaButton: "Contact Us",
  },
};

export default function GalleryPage() {
  const [lang, setLang] = useState<Lang>("hi");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof photos)[number] | null
  >(null);

  const t = content[lang];

  const categories = [
    { id: "all", label: t.all },
    { id: "vedic", label: t.vedic },
    { id: "life", label: t.life },
    { id: "events", label: t.events },
    { id: "festivals", label: t.festivals },
  ];

  const filteredPhotos =
    activeCategory === "all"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  return (
    <>
      <SiteHeader lang={lang} onLanguageChange={setLang} />

      <main className="overflow-hidden bg-[#fbf7ef] text-[#35251b]">

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#4b171b] px-6 py-24 text-white md:py-32">

          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#d5ad69]/30" />
          <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#d5ad69]/30" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-[#d5ad69]/20" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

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
                href="#photo-gallery"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d5ad69] px-7 py-4 text-sm font-semibold text-[#4b171b] transition hover:bg-[#e8c98f]"
              >
                {lang === "hi" ? "फोटो देखें" : "View Photos"}
                <ArrowRight size={17} stroke="#4b171b" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-full border border-[#d5ad69]/50 bg-gradient-to-br from-[#865348] to-[#321216] p-8"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#d5ad69]/40 text-center">
                <Images size={58} className="text-[#e3bd78]" />
                <p className="mt-7 text-3xl font-semibold text-[#f5e4c5]">
                  संस्कारों की झलक
                </p>
                <p className="mt-4 text-sm tracking-[0.2em] text-[#e3bd78]">
                  MOMENTS • MEMORIES
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* GALLERY */}
        <section id="photo-gallery" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-[#a47b42]">
                {t.sectionTag}
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#4b171b] md:text-5xl">
                {t.sectionTitle}
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#c49a58]" />
            </div>

            {/* CATEGORY FILTER */}
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    activeCategory === category.id
                      ? "bg-[#4b171b] text-white shadow-lg"
                      : "border border-[#e5d7c3] bg-white text-[#654c3d] hover:border-[#c49a58] hover:text-[#4b171b]"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* PHOTO GRID */}
            {filteredPhotos.length > 0 ? (
              <motion.div
                layout
                className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredPhotos.map((photo) => (
                    <motion.button
                      key={photo.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setSelectedPhoto(photo)}
                      className="group relative overflow-hidden rounded-2xl border border-[#e5d7c3] bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#eee3d2]">
                        <img
                          src={photo.src}
                          alt={
                            lang === "hi"
                              ? photo.titleHi
                              : photo.titleEn
                          }
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                          loading="lazy"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#24100e]/75 via-transparent to-transparent opacity-80" />

                        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                          <p className="text-lg font-semibold">
                            {lang === "hi"
                              ? photo.titleHi
                              : photo.titleEn}
                          </p>
                          <p className="mt-2 text-xs tracking-wider text-[#e8c98f]">
                            {lang === "hi" ? "देखने के लिए क्लिक करें" : "CLICK TO VIEW"}
                          </p>
                        </div>

                        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#4b171b] opacity-0 transition group-hover:opacity-100">
                          <Images size={19} />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <p className="mt-16 text-center text-[#796858]">
                {t.empty}
              </p>
            )}

          </div>
        </section>

        {/* PHOTO PREVIEW */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4b171b] transition hover:bg-[#e8c98f]"
                aria-label="Close photo preview"
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="max-h-[90vh] max-w-5xl"
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  src={selectedPhoto.src}
                  alt={
                    lang === "hi"
                      ? selectedPhoto.titleHi
                      : selectedPhoto.titleEn
                  }
                  className="max-h-[78vh] max-w-full rounded-xl object-contain"
                />

                <p className="mt-4 text-center text-lg font-semibold text-white">
                  {lang === "hi"
                    ? selectedPhoto.titleHi
                    : selectedPhoto.titleEn}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#e4d4bb] bg-[#f3eadb] px-7 py-16 text-center md:px-16">

            <Camera size={42} className="mx-auto text-[#a47b42]" />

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
