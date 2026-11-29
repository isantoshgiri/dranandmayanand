
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Heart,
} from "lucide-react";

type SiteFooterProps = {
  lang?: "hi" | "en";
};

export default function SiteFooter({ lang = "hi" }: SiteFooterProps) {
  const isHindi = lang === "hi";

  const links = [
    { label: isHindi ? "होम" : "Home", href: "/" },
    { label: isHindi ? "परिचय" : "About Us", href: "/about-us" },
    { label: isHindi ? "शिक्षा" : "Education", href: "/education" },
    { label: isHindi ? "गुरुकुल जीवन" : "Gurukul Life", href: "/gurukul" },
    { label: isHindi ? "गतिविधियां" : "Activities", href: "/activities" },
    { label: isHindi ? "गैलरी" : "Gallery", href: "/gallery" },
    { label: isHindi ? "संपर्क" : "Contact", href: "/contact" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">

          <div className="footer__brand">
            <Link href="/" className="brand">
              <img
                src="/logo.png"
                alt="विद्यालय का लोगो"
                className="brand__logo"
              />
              <span className="brand__text">
                <span className="brand__name">
                  {isHindi
                    ? "श्री सोमेश्वर वेद विद्यालय"
                    : "Shri Someshwar Ved Vidyalay"}
                </span>
                <span className="brand__place">
                  {isHindi ? "उज्जैन, मध्य प्रदेश" : "Ujjain, Madhya Pradesh"}
                </span>
              </span>
            </Link>

            <p className="footer__desc">
              {isHindi
                ? "वैदिक ज्ञान, भारतीय संस्कृति और संस्कारों की परंपरा को आगे बढ़ाने के लिए समर्पित एक शैक्षणिक प्रयास।"
                : "An educational institution dedicated to Vedic knowledge, Indian culture and traditional values."}
            </p>

            <div className="socials">
              <a
                href="https://www.instagram.com/shrisomeshwarvedvidyalayujjain/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <span className="social-icon-text">IG</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61590677377385"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <span className="social-icon-text">f</span>
              </a>
            </div>
          </div>

          <div>
            <h3>{isHindi ? "महत्वपूर्ण लिंक" : "Quick Links"}</h3>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{isHindi ? "संपर्क जानकारी" : "Contact Information"}</h3>

            <ul className="footer__contact">
              <li>
                <MapPin size={18} />
                <span>
                  {isHindi
                    ? "परशुराम मंदिर, नीलगंगा रोड, नानाखेड़ा, उज्जैन, मध्य प्रदेश – 456010"
                    : "Parshuram Mandir, Neelganga Road, Nanakheda, Ujjain, Madhya Pradesh – 456010"}
                </span>
              </li>

              <li>
                <Phone size={18} />
                <a href="tel:08120793586">081207 93586</a>
              </li>

              <li>
                <Mail size={18} />
                <span>
                  {isHindi
                    ? "ईमेल जानकारी शीघ्र उपलब्ध होगी"
                    : "Email information coming soon"}
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <p>
              © {new Date().getFullYear()} Shri Someshwar Ved Vidyalay.
              {isHindi ? " सर्वाधिकार सुरक्षित।" : " All rights reserved."}
            </p>

            <p className="footer__shloka">
              सर्वे भवन्तु सुखिनः
              <small>
                <Heart size={13} className="inline" /> {isHindi ? "भारतीय संस्कृति" : "Indian Culture"}
              </small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
