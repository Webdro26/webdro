import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Github,
  Mail,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Website Development",
  "Software Development",
  "UI/UX Design",
  "Mobile App Development",
  "Digital Marketing",
  "AI & Automation",
  "Graphic Design",
];

export default function Footer() {
  return (
    <footer className="wd-footer">
      <div className="container">

        {/* FOOTER INTRO */}
        <div className="wd-footer-intro">
          <Link href="/" className="wd-footer-brand" aria-label="Webdro home">
  <Image
    src="https://res.cloudinary.com/djt18fofb/image/upload/v1797078487/44896.jpg"
    alt="Webdro"
    width={150}
    height={48}
    className="wd-footer-logo"
  />
</Link>

          <div className="wd-footer-intro-content">
            <h2>
              Ideas into
              <br />
              <em>impact.</em>
            </h2>

            <p>
              Independent digital design and technology studio
              building thoughtful digital experiences for
              ambitious businesses.
            </p>
          </div>
        </div>

        {/* FOOTER LINKS */}
        <div className="wd-footer-main">

          <div className="wd-footer-column">
            <span className="wd-footer-label">EXPLORE</span>

            <nav className="wd-footer-nav">
              {navigation.map((item) => (
                <Link href={item.href} key={item.label}>
                  {item.label}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </nav>
          </div>

          <div className="wd-footer-column wd-footer-services">
            <span className="wd-footer-label">WHAT WE DO</span>

            <div className="wd-footer-service-list">
              {services.map((service, index) => (
                <span key={service}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="wd-footer-column wd-footer-connect">
            <span className="wd-footer-label">GET IN TOUCH</span>

            <p>
              Have something in mind?
              <br />
              We&apos;d love to hear about it.
            </p>

            <a
              className="wd-footer-email"
              href="mailto:contact@webdro.in"
            >
              <Mail size={16} />
              contact@webdro.in
              <ArrowUpRight size={15} />
            </a>

            <span className="wd-footer-label wd-footer-social-label">
              FOLLOW OUR JOURNEY
            </span>

            <div className="wd-footer-socials">
              <a
                href="https://www.instagram.com/webdro.in?avpt=MTdnbmw1OG9reTZ0dw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/company/145480149/admin/dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://github.com/Webdro26"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* LARGE BRAND WORDMARK */}
        <div className="wd-footer-wordmark" aria-hidden="true">
          WEBDRO<span>.</span>
        </div>

        {/* BOTTOM BAR */}
        <div className="wd-footer-bottom">
          <span>
            © {new Date().getFullYear()} Webdro. All rights reserved.
          </span>

          <span className="wd-footer-bottom-center">
            THINK CLEAR. BUILD SMART. MOVE FORWARD.
          </span>

          <Link href="/" className="wd-footer-back-top">
            BACK TO TOP <ArrowUpRight size={14} />
          </Link>
        </div>

      </div>
    </footer>
  );
}
