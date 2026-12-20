"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send enquiry.");
      setStatus("error");
    }
  }

  if (status === "success") return <div className="form-success"><CheckCircle2 size={34}/><h3>Thanks for reaching out.</h3>  <p>Your enquiry has been received. We&apos;ll be in touch soon.</p></div>;

  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-row"><label>Your name<input name="name" required placeholder="Name"/></label><label>Email address<input name="email" type="email" required placeholder="you@company.com"/></label></div>
    <div className="form-row"><label>Phone number<input name="phone" placeholder="+91"/></label><label>Company<input name="company" placeholder="Your company"/></label></div>
    <div className="form-row"><label>What do you need?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website development</option><option>Software development</option><option>Mobile app development</option><option>UI/UX design</option><option>Digital marketing</option><option>Automation & AI</option><option>Other</option></select></label><label>Estimated budget<select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under ₹25,000</option><option>₹25,000 – ₹75,000</option><option>₹75,000 – ₹2,00,000</option><option>₹2,00,000+</option>    <option>Let&apos;s discuss</option></select></label></div>
    <label>Tell us about your project<textarea name="message" required rows={4} placeholder="A little about your idea, goals and timeline..."/></label>
    {status === "error" && <p className="form-error">{error}</p>}
    <button className="button button-light" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send project enquiry"} <ArrowUpRight size={17}/></button>
    <p className="form-note">Your information is only used to respond to your enquiry.</p>
  </form>;
}
