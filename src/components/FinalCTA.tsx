
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Check } from "lucide-react";
import "./FinalCTA.css";

const services = [
  "Website Design",
  "Web Development",
  "Software Development",
  "Mobile App Development",
  "UI/UX Design",
  "Digital Marketing",
  "AI & Automation",
  "Other",
];

export default function FinalCTA() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `New project enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Hello Webdro,

I&apos;d like to discuss a project.

Name: ${name}
Email: ${email}
Company: ${company || "Not provided"}
Services: ${selectedServices.join(", ") || "Not specified"}

Project details:
${message}

Looking forward to hearing from you.`
    );

    window.location.href = `mailto:contact@webdro.in?subject=${subject}&body=${body}`;
  };

  return (
    <section className="final-cta-section" id="contact">
      <div className="container">
        <div className="final-cta-grid">

          {/* LEFT CONTENT */}
          <div className="final-cta-left">
            <span className="final-cta-eyebrow">
              <span className="final-cta-dot" />
              WEBDRO / LET&apos;S CONNECT
            </span>

            <h2 className="final-cta-title">
              HAVE A
              <br />
              CHALLENGE
              <br />
              FOR US<span>?</span>
            </h2>

            <h3 className="final-cta-subtitle">
              Let&apos;s make something
              <br />
              <em>worth remembering.</em>
            </h3>

            <p className="final-cta-description">
              Have an idea, a business to grow, or a problem
              worth solving? Tell us what you have in mind.
              Let&apos;s turn it into something meaningful.
            </p>

            <div className="final-cta-contact">
              <span className="final-cta-contact-label">
                PREFER EMAIL?
              </span>

              <a href="mailto:contact@webdro.in">
                <Mail size={17} />
                contact@webdro.in
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="final-cta-availability">
              <span />
              Open to new projects and collaborations
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="final-cta-form-wrap">
            <div className="final-cta-form-heading">
              <span>LET&apos;S GET TO KNOW YOUR IDEA</span>
              <h3>Tell us about your project.</h3>
              <p>
                A few details are enough. We&apos;ll take it from there.
              </p>
            </div>

            <form
              className="final-cta-form"
              onSubmit={handleSubmit}
            >
              <div className="final-cta-fields">
                <label className="final-cta-field">
                  <span>Your name *</span>
                  <input
                    type="text"
                    placeholder="murugan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>

                <label className="final-cta-field">
                  <span>Email address *</span>
                  <input
                    type="email"
                    placeholder="murugan@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
              </div>

              <label className="final-cta-field">
                <span>Company / Brand name</span>
                <input
                  type="text"
                  placeholder="Your company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </label>

              <div className="final-cta-service-field">
                <span className="final-cta-input-label">
                  What do you need help with?
                </span>

                <div className="final-cta-service-options">
                  {services.map((service) => {
                    const active = selectedServices.includes(service);

                    return (
                      <button
                        type="button"
                        key={service}
                        className={`final-cta-service-chip ${
                          active ? "active" : ""
                        }`}
                        onClick={() => toggleService(service)}
                        aria-pressed={active}
                      >
                        {active && <Check size={13} />}
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="final-cta-field final-cta-message-field">
                <span>Tell us a little about your project *</span>
                <textarea
                  placeholder="What's on your mind? Tell us about your idea, goals or challenge..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  required
                />
              </label>

              <button
                type="submit"
                className="final-cta-submit"
              >
                <span>Send project enquiry</span>
                <ArrowUpRight size={19} />
              </button>

              <p className="final-cta-privacy">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>

        <div className="final-cta-bottom">
          <span>GOOD THINGS START WITH A CONVERSATION.</span>
          <span>WEBDRO © 2026</span>
        </div>
      </div>
    </section>
  );
}
