
"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Flame,
  Users,
  Target,
  Eye,
  Landmark,
  HeartHandshake,
  ShieldCheck,
  Sun,
  ScrollText,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "वेद एवं शास्त्र अध्ययन",
    text: "वेद मंत्रों, वैदिक साहित्य और शास्त्रीय ज्ञान का व्यवस्थित अध्ययन।",
  },
  {
    icon: GraduationCap,
    title: "संस्कृत एवं व्याकरण",
    text: "संस्कृत भाषा, व्याकरण, उच्चारण और भारतीय ज्ञान परंपरा का अध्ययन।",
  },
  {
    icon: Flame,
    title: "यज्ञ एवं वैदिक अनुष्ठान",
    text: "यज्ञ, वैदिक परंपराओं और धार्मिक संस्कारों का परिचय एवं व्यावहारिक ज्ञान।",
  },
  {
    icon: Users,
    title: "गुरु-शिष्य परंपरा",
    text: "गुरुजनों के मार्गदर्शन में अनुशासन, सेवा, विनम्रता और सदाचार का विकास।",
  },
];

const values = [
  {
    icon: BookOpen,
    title: "ज्ञान",
    text: "प्राचीन वैदिक ज्ञान और शास्त्रीय परंपराओं का अध्ययन।",
  },
  {
    icon: ShieldCheck,
    title: "अनुशासन",
    text: "जीवन में नियम, संयम और जिम्मेदारी का महत्व।",
  },
  {
    icon: HeartHandshake,
    title: "सेवा",
    text: "समाज, गुरुजनों और जरूरतमंदों के प्रति सेवा भाव।",
  },
  {
    icon: Sun,
    title: "संस्कार",
    text: "सदाचार, विनम्रता और उत्तम जीवन मूल्यों का विकास।",
  },
];

function VisualPanel({
  label,
  title,
  subtitle,
  icon: Icon,
}: {
  label: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}) {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-[#d9bd7b] bg-gradient-to-br from-[#f5e8c9] via-[#ead9b4] to-[#d9bd82] p-7 shadow-[0_20px_55px_rgba(91,43,20,0.12)] md:min-h-[420px]">
      <div className="absolute -right-16 -top-16 size-64 rounded-full border border-[#fff8e7]/70" />
      <div className="absolute -right-7 -top-7 size-44 rounded-full border border-[#fff8e7]/70" />
      <div className="absolute -bottom-20 -left-16 size-64 rounded-full bg-[#fff8e7]/30 blur-2xl" />

      <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center text-center">
        <div className="mb-6 flex size-24 items-center justify-center rounded-full border border-[#fff8e7] bg-[#fff8e7]/70 text-[#8e171d] shadow-lg">
          <Icon size={43} strokeWidth={1.4} />
        </div>

        <span className="rounded-full border border-[#a77a35]/30 bg-[#fff8e7]/60 px-4 py-2 text-xs font-bold tracking-widest text-[#95651e]">
          {label}
        </span>

        <h3 className="mt-5 text-3xl font-bold text-[#5b2019] md:text-4xl">
          {title}
        </h3>

        <p className="mt-3 max-w-xs text-sm leading-7 text-[#79563a]">
          {subtitle}
        </p>

        <div className="mt-7 h-px w-24 bg-[#a77a35]/50" />
        <span className="mt-3 text-xs font-semibold tracking-[0.25em] text-[#95651e]">
          श्री सोमेश्वर वेद विद्यालय
        </span>
      </div>
    </div>
  );
}

export default function AboutUsPage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");

  const changeLang = (newLang: "hi" | "en") => {
    setLang(newLang);
  };

  return (
    <>
      <SiteHeader lang={lang} onLanguageChange={changeLang} />

      <main className="overflow-hidden bg-[#fff9eb] text-[#54201b]">

        {/* HERO */}
        <section className="relative border-b border-[#ead8b2] bg-[radial-gradient(ellipse_at_top_right,_#f5e7c7,_transparent_55%)]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e5c982] bg-[#fff1d4] px-4 py-2 text-sm font-semibold text-[#9c6b22]">
                <Sparkles size={15} />
                हमारी संस्था
              </span>

              <h1 className="mt-7 text-4xl font-bold leading-[1.25] tracking-tight md:text-6xl">
                ज्ञान की परंपरा,
                <span className="mt-2 block text-[#9b1820]">
                  संस्कारों का निर्माण
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#806c58] md:text-lg">
                श्री सोमेश्वर वेद विद्यालय, उज्जैन भारतीय वैदिक ज्ञान,
                संस्कृत भाषा, शास्त्रीय परंपराओं और जीवन मूल्यों के
                अध्ययन एवं संरक्षण के लिए समर्पित एक शैक्षणिक प्रयास है।
              </p>

              <p className="mt-3 max-w-xl text-base leading-8 text-[#806c58]">
                हमारा उद्देश्य विद्यार्थियों में ज्ञान के साथ-साथ
                अनुशासन, सेवा, विनम्रता और सदाचार की भावना विकसित करना है।
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#94151d] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(148,21,29,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#701017] hover:shadow-xl"
                >
                  हमसे जुड़ें
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/#education"
                  className="inline-flex items-center gap-2 rounded-full border border-[#b98b3d] bg-white/60 px-7 py-4 text-sm font-bold text-[#7d241d] transition duration-300 hover:-translate-y-1 hover:bg-[#fff0d2]"
                >
                  हमारी शिक्षा देखें
                  <ChevronRight size={17} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#e8d7b5] pt-6 text-sm text-[#866c4c]">
                <span className="flex items-center gap-2">
                  <BookOpen size={17} className="text-[#a01820]" />
                  वैदिक ज्ञान
                </span>
                <span className="flex items-center gap-2">
                  <Users size={17} className="text-[#a01820]" />
                  गुरु-शिष्य परंपरा
                </span>
                <span className="flex items-center gap-2">
                  <Flame size={17} className="text-[#a01820]" />
                  भारतीय संस्कार
                </span>
              </div>
            </div>

            <VisualPanel
              label="ज्ञान • संस्कार • साधना"
              title="विद्या से जीवन निर्माण"
              subtitle="वैदिक परंपरा से प्रेरित शिक्षा और संस्कारों की यात्रा"
              icon={Landmark}
            />
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-14 md:grid-cols-2">

            <div className="order-2 md:order-1">
              <VisualPanel
                label="हमारी प्रेरणा"
                title="गुरु-शिष्य परंपरा"
                subtitle="ज्ञान, विनम्रता और जीवन मूल्यों के साथ आगे बढ़ने का मार्ग"
                icon={ScrollText}
              />
            </div>

            <div className="order-1 md:order-2">
              <span className="text-sm font-bold tracking-[0.18em] text-[#ae7828]">
                हमारा परिचय
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-snug md:text-4xl">
                वैदिक ज्ञान और
                <span className="text-[#a01820]"> भारतीय संस्कृति</span>
                की समृद्ध परंपरा
              </h2>

              <div className="mt-7 space-y-5 text-base leading-8 text-[#806c58]">
                <p>
                  उज्जैन की पावन सांस्कृतिक और आध्यात्मिक भूमि पर
                  स्थित श्री सोमेश्वर वेद विद्यालय का उद्देश्य
                  वैदिक शिक्षा एवं भारतीय ज्ञान परंपरा के महत्व
                  को विद्यार्थियों तक पहुँचाना है।
                </p>

                <p>
                  हमारी शिक्षा परंपरा में वेद अध्ययन, संस्कृत,
                  शास्त्रीय ज्ञान और धार्मिक संस्कारों के साथ
                  विद्यार्थियों के चरित्र निर्माण को भी महत्व दिया जाता है।
                </p>

                <p>
                  हम मानते हैं कि शिक्षा केवल पुस्तकीय ज्ञान तक
                  सीमित नहीं है। शिक्षा का वास्तविक उद्देश्य
                  व्यक्ति के विचार, व्यवहार और जीवन को बेहतर बनाना है।
                </p>

                <p>
                  गुरुजनों के मार्गदर्शन में विद्यार्थी ज्ञान के साथ
                  सेवा, अनुशासन, विनम्रता और सामाजिक जिम्मेदारी
                  जैसे मूल्यों को समझने का प्रयास करते हैं।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}
        <section className="bg-[#f4ead5] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">
                हमारा संकल्प
              </span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                उद्देश्य एवं दृष्टि
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#806c58]">
                वैदिक ज्ञान की परंपरा को आगे बढ़ाते हुए विद्यार्थियों
                में ज्ञान, चरित्र और संस्कारों का समन्वय विकसित करना।
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              <div className="group rounded-[26px] border border-[#e4d0a5] bg-[#fffaf0] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">
                <div className="mb-7 flex size-16 items-center justify-center rounded-2xl bg-[#94151d] text-[#f7d779] shadow-lg">
                  <Target size={30} />
                </div>
                <span className="text-sm font-bold tracking-widest text-[#ad7b2c]">
                  OUR MISSION
                </span>
                <h3 className="mt-3 text-2xl font-bold">हमारा उद्देश्य</h3>
                <p className="mt-5 leading-8 text-[#806c58]">
                  विद्यार्थियों को वेद, संस्कृत, भारतीय संस्कृति और
                  शास्त्रीय ज्ञान से परिचित कराना। शिक्षा के साथ
                  अनुशासन, सेवा, सदाचार और जीवन मूल्यों को
                  विकसित करने का वातावरण प्रदान करना।
                </p>
              </div>

              <div className="group rounded-[26px] border border-[#e4d0a5] bg-[#fffaf0] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">
                <div className="mb-7 flex size-16 items-center justify-center rounded-2xl bg-[#94151d] text-[#f7d779] shadow-lg">
                  <Eye size={30} />
                </div>
                <span className="text-sm font-bold tracking-widest text-[#ad7b2c]">
                  OUR VISION
                </span>
                <h3 className="mt-3 text-2xl font-bold">हमारी दृष्टि</h3>
                <p className="mt-5 leading-8 text-[#806c58]">
                  ऐसी शिक्षण परंपरा को प्रोत्साहित करना जिसमें
                  प्राचीन ज्ञान और आधुनिक जीवन की आवश्यकताओं के
                  बीच संतुलन हो तथा विद्यार्थी संस्कारवान,
                  जिम्मेदार और जागरूक नागरिक बनें।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">
                हमारी शिक्षा
              </span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                वैदिक अध्ययन की परंपरा
              </h2>
            </div>
            <p className="max-w-lg leading-8 text-[#806c58]">
              ज्ञान, संस्कार और साधना के माध्यम से विद्यार्थियों
              के सर्वांगीण विकास की दिशा में प्रयास।
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-[#ead8b2] bg-white p-7 shadow-[0_8px_25px_rgba(80,40,15,0.04)] transition duration-300 hover:-translate-y-2 hover:border-[#cda64f] hover:shadow-[0_18px_40px_rgba(80,40,15,0.12)]"
                >
                  <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-[#f6ead0] text-[#99151d] transition group-hover:bg-[#99151d] group-hover:text-[#f5d477]">
                    <Icon size={27} />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#b48a40]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#806c58]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* VALUES */}
        <section className="border-y border-[#ead8b2] bg-[#fff5df] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">
                हमारे जीवन मूल्य
              </span>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                शिक्षा के साथ संस्कार
              </h2>
              <p className="mt-5 leading-8 text-[#806c58]">
                हमारा प्रयास है कि ज्ञान के साथ विद्यार्थियों के
                जीवन में अच्छे विचार और उत्तम आचरण का विकास हो।
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-[#ead8b2] bg-[#fffaf0] p-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#f1e2c2] text-[#94151d]">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{value.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#806c58]">
                      {value.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* GURUKUL LIFE */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9782b]">
                गुरुकुल जीवन
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-snug md:text-5xl">
                शिक्षा के साथ
                <span className="text-[#a01820]"> जीवन निर्माण</span>
              </h2>

              <p className="mt-7 leading-8 text-[#806c58]">
                गुरुकुल जीवन में शिक्षा के साथ अनुशासन, सेवा,
                सामूहिकता, विनम्रता और संस्कारों को महत्व दिया जाता है।
                विद्यार्थी गुरुजनों के मार्गदर्शन में अध्ययन और
                जीवन के विभिन्न मूल्यों को समझने का प्रयास करते हैं।
              </p>

              <p className="mt-4 leading-8 text-[#806c58]">
                प्रार्थना, अध्ययन, स्वाध्याय, सेवा और सामूहिक गतिविधियों
                के माध्यम से विद्यार्थियों में जिम्मेदारी, सहयोग और
                आत्मानुशासन की भावना विकसित करने का प्रयास किया जाता है।
              </p>

              <Link
                href="/#gurukul"
                className="group mt-8 inline-flex items-center gap-3 rounded-full border border-[#a9782b] px-6 py-3 font-bold text-[#8c211d] transition hover:bg-[#94151d] hover:text-white"
              >
                गुरुकुल जीवन देखें
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
            </div>

            <VisualPanel
              label="गुरुकुल की परंपरा"
              title="संस्कारमय जीवन"
              subtitle="अध्ययन, अनुशासन, सेवा और सामूहिकता का सुंदर समन्वय"
              icon={GraduationCap}
            />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#570d12] px-6 py-20 text-center text-white md:py-28">
          <div className="absolute -left-24 -top-24 size-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -right-20 size-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-[#d7b45c]/50 bg-white/5 text-[#e6bd52]">
              <Landmark size={31} />
            </div>

            <span className="mt-7 inline-block text-sm font-bold tracking-[0.2em] text-[#e6bd52]">
              आइए, इस परंपरा से जुड़ें
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-snug md:text-5xl">
              ज्ञान और संस्कारों की
              <span className="block text-[#edca77]">इस यात्रा के सहभागी बनें</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#e8d2bd]">
              वैदिक ज्ञान, भारतीय संस्कृति और शिक्षा की इस परंपरा
              के बारे में अधिक जानने के लिए हमसे संपर्क करें।
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#e6bd52] px-8 py-4 font-bold text-[#4b1a12] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#f5d77f]"
              >
                संपर्क करें
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                मुख्य पृष्ठ
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
