import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { services } from "@/lib/content";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const service = services.find((item) => item.slug === slug);
  return { title: service?.title || "Service" };
}
export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return <div className="detail-page"><div className="container"><Link href="/services" className="back-link"><ArrowLeft size={15}/> All services</Link><span className="eyebrow">{service.category} / {service.number}</span><h1>{service.title}<br/><em>made meaningful.</em></h1><p className="detail-lead">{service.description}</p><div className="detail-tags">{service.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="detail-content"><div><span className="eyebrow">THE OPPORTUNITY</span><h2>Make your next move<br/><em>with confidence.</em></h2></div><div><p>Every business has a different challenge. We start by understanding yours, then bring the right mix of strategy, design and technology to create a solution that works in the real world.</p><p>From early discovery to launch and beyond, we keep the process collaborative, transparent and focused on the outcome.</p><Link href="/contact" className="button button-light">Discuss your project <ArrowUpRight size={17}/></Link></div></div></div></div>;
}
