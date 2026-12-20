import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Start a Project" };
export default function ContactPage(){return <div className="page-shell"><section className="page-hero container"><span className="eyebrow">LET&apos;S TALK / 07</span><h1>Have something<br/><em>good in mind?</em></h1><p>Tell us what you&apos;re thinking. A little context is enough to start a meaningful conversation.</p></section><section className="section container contact-layout"><div className="contact-aside"><span className="eyebrow">GET IN TOUCH</span><h2>Good things<br/>start with <em>hello.</em></h2><a href="mailto:contact@webdro.in"><Mail size={17}/> contact@webdro.in</a><span><MapPin size={17}/> India · Working worldwide</span><p>Share a few details and our team will get back to you to discuss the next steps.</p></div><ContactForm/></section></div>}
