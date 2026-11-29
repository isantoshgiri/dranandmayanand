
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Send,
  ArrowRight,
  Clock,
  ExternalLink,
} from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "hi" | "en";

const PHONE = "8120793586";
const WHATSAPP = "918120793586";

const ADDRESS =
  "परशुराम मंदिर, नीलगंगा रोड, नानाखेड़ा, उज्जैन, मध्य प्रदेश - 456010";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(ADDRESS);

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(ADDRESS) +
  "&output=embed";

export default function ContactPage() {
  const [lang, setLang] = useState<Lang>("hi");

  const changeLang = (newLang: Lang) => {
    setLang(newLang);
  };

  const content = {
    hi: {
      tag: "संपर्क करें",
      title: "हमसे जुड़ें",
      subtitle:
        "शिक्षा, प्रवेश या गुरुकुल से संबंधित किसी भी जानकारी के लिए हमसे संपर्क करें। हमें आपसे बात करके खुशी होगी।",
      contactTitle: "संपर्क जानकारी",
      addressTitle: "हमारा पता",
      addressText: ADDRESS,
      phoneTitle: "फोन नंबर",
      phoneText: "हमसे सीधे बात करें",
      whatsappTitle: "WhatsApp",
      whatsappText: "WhatsApp पर संदेश भेजें",
      direction: "दिशा देखें",
      call: "कॉल करें",
      chat: "Chat on WhatsApp",
      mapTag: "हमारा स्थान",
      mapTitle: "गुरुकुल तक कैसे पहुंचें?",
      mapDescription:
        "नीचे दिए गए मैप की सहायता से आप हमारे गुरुकुल तक आसानी से पहुंच सकते हैं।",
      formTag: "संदेश भेजें",
      formTitle: "हमसे संपर्क करें",
      formDescription:
        "अपना विवरण और संदेश भेजें। हम आपसे WhatsApp के माध्यम से संपर्क करेंगे।",
      name: "आपका नाम",
      namePlaceholder: "अपना नाम लिखें",
      mobile: "मोबाइल नंबर",
      mobilePlaceholder: "अपना मोबाइल नंबर लिखें",
      message: "आपका संदेश",
      messagePlaceholder: "आप क्या जानना चाहते हैं?",
      submit: "WhatsApp पर संदेश भेजें",
      quote: "सा विद्या या विमुक्तये",
      quoteText: "विद्या वही है जो हमें अज्ञान से मुक्त करे।",
      ctaTitle: "वैदिक शिक्षा की परंपरा से जुड़ें",
      ctaDescription:
        "भारतीय ज्ञान, संस्कार और वैदिक परंपरा को जानने के लिए हमसे संपर्क करें।",
      ctaButton: "अभी संपर्क करें",
      required: "कृपया सभी जानकारी भरें।",
      invalidMobile: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    },
    en: {
      tag: "CONTACT US",
      title: "Get in Touch",
      subtitle:
        "For information about education, admissions, or Gurukul life, feel free to contact us. We would be happy to hear from you.",
      contactTitle: "Contact Information",
      addressTitle: "Our Address",
      addressText: ADDRESS,
      phoneTitle: "Phone Number",
      phoneText: "Talk to us directly",
      whatsappTitle: "WhatsApp",
      whatsappText: "Send us a message on WhatsApp",
      direction: "Get Directions",
      call: "Call Now",
      chat: "Chat on WhatsApp",
      mapTag: "OUR LOCATION",
      mapTitle: "How to Reach the Gurukul?",
      mapDescription:
        "Use the map below to find your way to our Gurukul.",
      formTag: "SEND A MESSAGE",
      formTitle: "Contact Us",
      formDescription:
        "Share your details and message. We will connect with you through WhatsApp.",
      name: "Your Name",
      namePlaceholder: "Enter your name",
      mobile: "Mobile Number",
      mobilePlaceholder: "Enter your mobile number",
      message: "Your Message",
      messagePlaceholder: "What would you like to know?",
      submit: "Send Message on WhatsApp",
      quote: "सा विद्या या विमुक्तये",
      quoteText: "True knowledge is that which liberates us.",
      ctaTitle: "Connect with the Tradition of Vedic Education",
      ctaDescription:
        "Contact us to learn more about Indian knowledge, values, and Vedic traditions.",
      ctaButton: "Contact Us Now",
      required: "Please fill in all the details.",
      invalidMobile: "Please enter a valid 10-digit mobile number.",
    },
  };

  const t = content[lang];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !mobile || !message) {
      alert(t.required);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert(t.invalidMobile);
      return;
    }

    const whatsappMessage =
      `Namaste,\n\nName: ${name}\nMobile: ${mobile}\nMessage: ${message}`;

    const whatsappURL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf7f0] text-[#351719]">
      <SiteHeader lang={lang} onLanguageChange={changeLang} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#4b171b] px-5 py-24 text-center text-white md:py-32">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-[#d5ad69]/20" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-[#d5ad69]/20" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-3xl"
        >
          <span className="mb-5 inline-block rounded-full border border-[#d5ad69]/50 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-[#e6c78f]">
            {t.tag}
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            {t.title}
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            {t.subtitle}
          </p>

          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#d5ad69]" />
        </motion.div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#b18a4a]">
              {t.tag}
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              {t.contactTitle}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* ADDRESS CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-[#e8dfd0] bg-white p-7 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f6eddf] text-[#8c632d]">
                <MapPin size={27} />
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {t.addressTitle}
              </h3>

              <p className="min-h-[72px] text-sm leading-7 text-[#806c58]">
                {t.addressText}
              </p>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#4b171b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#67242a]"
              >
                <Navigation size={17} className="text-white" />
                <span className="text-white">{t.direction}</span>
                <ExternalLink size={14} className="text-white" />
              </a>
            </motion.div>

            {/* PHONE CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-[#e8dfd0] bg-white p-7 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f6eddf] text-[#8c632d]">
                <Phone size={27} />
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {t.phoneTitle}
              </h3>

              <p className="mb-2 text-sm text-[#806c58]">
                {t.phoneText}
              </p>

              <p className="text-lg font-bold tracking-wide">
                +91 {PHONE}
              </p>

              <a
                href={`tel:+91${PHONE}`}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#4b171b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#67242a]"
              >
                <Phone size={17} className="text-white" />
                <span className="text-white">{t.call}</span>
              </a>
            </motion.div>

            {/* WHATSAPP CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-[#e8dfd0] bg-white p-7 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#e6f6eb] text-[#168b48]">
                <MessageCircle size={27} />
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {t.whatsappTitle}
              </h3>

              <p className="mb-2 text-sm text-[#806c58]">
                {t.whatsappText}
              </p>

              <p className="text-lg font-bold tracking-wide">
                +91 {PHONE}
              </p>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#168b48] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#116d39]"
              >
                <MessageCircle size={18} className="text-white" />
                <span className="text-white">{t.chat}</span>
                <ArrowRight size={16} className="text-white" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="bg-[#f1e9dc] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#a77b3e]">
              {t.mapTag}
            </span>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              {t.mapTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#806c58] md:text-base">
              {t.mapDescription}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Shri Someshwar Ved Vidyalaya Location"
            />
          </div>

          <div className="mt-7 text-center">
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4b171b] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#67242a]"
            >
              <Navigation size={18} className="text-white" />
              <span className="text-white">{t.direction}</span>
              <ArrowRight size={17} className="text-white" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-[#a77b3e]">
              {t.formTag}
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
              {t.formTitle}
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#806c58]">
              {t.formDescription}
            </p>

            <div className="mt-9 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0e4d1] text-[#8c632d]">
                <Clock size={23} />
              </div>

              <div>
                <h3 className="font-bold">
                  {t.whatsappTitle}
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#806c58]">
                  {t.whatsappText}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e8dfd0] bg-white p-7 shadow-lg md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.name}
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-[#e5dbcd] bg-[#fcfaf6] px-4 py-4 text-sm text-[#351719] outline-none transition placeholder:text-[#a99a88] focus:border-[#a77b3e]"
                />
              </div>

              <div>
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.mobile}
                </label>

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  placeholder={t.mobilePlaceholder}
                  className="w-full rounded-xl border border-[#e5dbcd] bg-[#fcfaf6] px-4 py-4 text-sm text-[#351719] outline-none transition placeholder:text-[#a99a88] focus:border-[#a77b3e]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.message}
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-[#e5dbcd] bg-[#fcfaf6] px-4 py-4 text-sm text-[#351719] outline-none transition placeholder:text-[#a99a88] focus:border-[#a77b3e]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#168b48] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#116d39]"
              >
                <Send size={18} className="text-white" />
                <span className="text-white">{t.submit}</span>
                <ArrowRight size={17} className="text-white" />
              </button>

              <p className="text-center text-xs leading-6 text-[#998873]">
                {t.whatsappText}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="bg-[#4b171b] px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d5ad69]" />

          <h2 className="text-3xl font-bold text-[#e6c78f] md:text-4xl">
            {t.quote}
          </h2>

          <p className="mt-5 text-base text-white/75 md:text-lg">
            {t.quoteText}
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#d5ad69]" />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 text-center md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            {t.ctaTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#806c58]">
            {t.ctaDescription}
          </p>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#4b171b] px-8 py-4 font-bold text-white transition hover:bg-[#67242a]"
          >
            <MessageCircle size={19} className="text-white" />
            <span className="text-white">{t.ctaButton}</span>
            <ArrowRight size={18} className="text-white" />
          </a>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </main>
  );
}
