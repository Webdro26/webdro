const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "YOUR_CLOUD_NAME";

/**
 * Cloudinary delivery URL. Upload portfolio screenshots using the public IDs
 * listed below, or change the IDs to match the public IDs in your account.
 * f_auto + q_auto lets Cloudinary choose an efficient format and quality.
 */
export function cloudinaryImage(publicId: string, width = 1800) {
  return `https://res.cloudinary.com/${cloudinaryCloudName}/image/upload/f_auto,q_auto,w_${width},c_limit/${publicId}`;
}

export const services = [
  { number: "01", title: "Web Design & Development", slug: "web-design-development", category: "Digital experiences", description: "Digital platforms designed around people, built around performance, and made to move businesses forward.", tags: ["Strategy", "UI/UX", "Development"], icon: "Code2" },
  { number: "02", title: "Software Development", slug: "software-development", category: "Software & technology", description: "Purpose-built software that simplifies complex workflows and gives ambitious teams room to scale.", tags: ["Web apps", "SaaS", "Integrations"], icon: "Blocks" },
  { number: "03", title: "Mobile App Development", slug: "mobile-app-development", category: "Digital experiences", description: "Useful, intuitive mobile experiences that connect your customers to your business wherever they are.", tags: ["iOS", "Android", "Product"], icon: "Smartphone" },
  { number: "04", title: "UI/UX Design", slug: "ui-ux-design", category: "Digital experiences", description: "Research-led interfaces that make every interaction feel considered, clear and effortless.", tags: ["Research", "Prototyping", "Design systems"], icon: "PanelsTopLeft" },
  { number: "05", title: "Digital Marketing", slug: "digital-marketing", category: "Digital growth", description: "Thoughtful campaigns and measurable growth systems that turn attention into meaningful action.", tags: ["Performance", "Social", "SEO"], icon: "ChartNoAxesCombined" },
  { number: "06", title: "Automation & AI", slug: "automation-ai", category: "Software & technology", description: "Practical automation and AI workflows that remove repetitive work and unlock better decisions.", tags: ["AI workflows", "Automation", "Integration"], icon: "Workflow" },
  { number: "07", title: "Graphic & Brand Design", slug: "graphic-brand-design", category: "Creative & content", description: "Distinctive visual systems that make your brand recognizable, consistent and memorable.", tags: ["Identity", "Campaigns", "Creative"], icon: "PenTool" },
  { number: "08", title: "BI & Data Analytics", slug: "bi-data-analytics", category: "Software & technology", description: "Clear dashboards and connected data that help teams understand what is happening and what to do next.", tags: ["Dashboards", "Reporting", "Insights"], icon: "Database" }
];

export const projects = [
  {
    title: "Anvith Dazzle", category: "E-commerce", description: "A refined online shopping experience for a contemporary anti tarnish jewellery brand.",
    image: "",
    gallery: [cloudinaryImage("webdro/portfolio/anvith-dazzle/screen-01"), cloudinaryImage("webdro/portfolio/anvith-dazzle/screen-02")],
    tags: ["E-commerce", "UI/UX", "Development"], slug: "anvith-dazzle",
    client: "Anvith Dazzle", location: "Tirunelveli, India", delivered: "2026", services: ["E-commerce design", "Frontend & backend development"], stack: ["React", "Node.js", "MongoDB", "Cloudinary"],
    intro: "A digital storefront created to present a contemporary anti tarnish jewellery collection with clarity and confidence.",
    challenge: "The brand needed a polished online destination where customers could explore jewellery collections, understand product details and move smoothly towards a purchase.",
    challengePoints: [{ title: "Clear product discovery", description: "Organise collections so shoppers can find the pieces they are looking for." }, { title: "A premium presentation", description: "Give product imagery and details the space they need without making the experience feel complicated." }, { title: "A smoother shopping journey", description: "Connect browsing, account access and checkout into one consistent experience." }],
    solution: "We shaped the experience around product discovery and a straightforward shopping journey, with a responsive interface and connected commerce functionality.",
    impact: "A unified online storefront that gives the brand a place to present its collections and manage the customer shopping journey.",
    process: [{ title: "Discover", description: "Understand the brand, its collections and the needs of its shoppers." }, { title: "Design", description: "Create a product-led interface with clear navigation and considered visual hierarchy." }, { title: "Develop", description: "Build the storefront and connect the supporting commerce functionality." }]
  },
  {
    title: "Undr Ctrl", category: "Brand experience", description: "A bold digital storefront concept built around a distinctive food brand identity.",
    image: cloudinaryImage("webdro/portfolio/undr-ctrl/cover"), gallery: [cloudinaryImage("webdro/portfolio/undr-ctrl/screen-01"), cloudinaryImage("webdro/portfolio/undr-ctrl/screen-02")],
    tags: ["Web design", "Motion"], slug: "undr-ctrl", client: "Undr Ctrl", location: "India", delivered: "2026", services: ["Digital experience", "Motion design"], stack: ["React", "CSS", "Motion"],
    intro: "A bold digital storefront concept designed to translate a food brand's personality into an engaging web experience.",
    challenge: "The experience needed to feel distinctive and memorable while keeping the brand, menu and key information easy to explore.",
    challengePoints: [{ title: "A recognisable identity", description: "Carry the brand's visual character consistently across the experience." }, { title: "Product-led storytelling", description: "Make the food and menu the centre of attention." }, { title: "Movement with purpose", description: "Use motion to support the story rather than distract from it." }],
    solution: "A high-contrast visual direction, bold typography and a motion-led presentation bring the brand experience together.",
    impact: "A distinctive showcase experience that gives the brand a memorable digital presence.",
    process: [{ title: "Direction", description: "Establish the visual language and interaction approach." }, { title: "Experience", description: "Shape the page around the brand story and featured products." }, { title: "Build", description: "Implement responsive layouts and purposeful motion." }]
  },
  {
    title: "Timeaura", category: "E-commerce", description: "A modern commerce experience for watches and eyewear, designed for a new generation.",
    image: cloudinaryImage("webdro/portfolio/timeaura/cover"), gallery: [cloudinaryImage("webdro/portfolio/timeaura/screen-01"), cloudinaryImage("webdro/portfolio/timeaura/screen-02")],
    tags: ["E-commerce", "Development"], slug: "timeaura", client: "Timeaura", location: "India", delivered: "2026", services: ["E-commerce design", "Web development"], stack: ["React", "Node.js", "MongoDB", "Cloudinary"],
    intro: "A contemporary shopping experience for watches and eyewear, with a product discovery journey shaped around a younger audience.",
    challenge: "The store needed to bring two product categories together while keeping browsing simple and the visual identity consistent.",
    challengePoints: [{ title: "Category clarity", description: "Make watches and sunglasses easy to browse." }, { title: "Product presentation", description: "Give each product clear imagery and useful information." }, { title: "Consistent commerce", description: "Keep the shopping experience connected across devices." }],
    solution: "A modern dark visual direction, clear product groupings and responsive commerce pages create a consistent storefront.",
    impact: "A unified online destination for the brand's watch and eyewear collections.",
    process: [{ title: "Plan", description: "Define the category structure and customer journey." }, { title: "Design", description: "Create a premium visual system and product layouts." }, { title: "Develop", description: "Build responsive shopping pages and supporting functionality." }]
  },
  {
    title: "VBuild Ventures", category: "Corporate", description: "A confident digital presence for a construction and materials business.",
    image: cloudinaryImage("webdro/portfolio/vbuild-ventures/cover"), gallery: [cloudinaryImage("webdro/portfolio/vbuild-ventures/screen-01"), cloudinaryImage("webdro/portfolio/vbuild-ventures/screen-02")],
    tags: ["Corporate", "Web design"], slug: "vbuild-ventures", client: "VBuild Ventures", location: "India", delivered: "2026", services: ["Corporate website", "UI/UX design"], stack: ["Next.js", "React", "CSS"],
    intro: "A clear corporate website for a construction and materials business, designed to communicate its offering with confidence.",
    challenge: "The business needed a professional online presence that could explain its services and make it easier for potential customers to understand what it offers.",
    challengePoints: [{ title: "Communicate the offering", description: "Present construction and materials services in a clear structure." }, { title: "Build confidence", description: "Use a considered visual system to support the business identity." }, { title: "Guide enquiries", description: "Make key information and contact pathways easy to find." }],
    solution: "A restrained corporate visual system, clear service sections and responsive layouts create a focused business website.",
    impact: "A professional digital presence that introduces the business and its services in one place.",
    process: [{ title: "Understand", description: "Map the business offering and the information customers need." }, { title: "Structure", description: "Organise pages and content around clear user journeys." }, { title: "Deliver", description: "Build and refine the responsive website." }]
  },
  {
    title: "Anil Star Bright Crackers", category: "E-commerce", description: "A festive commerce experience designed to make product discovery simple and engaging.",
    image: cloudinaryImage("webdro/portfolio/anil-star-bright-crackers/cover"), gallery: [cloudinaryImage("webdro/portfolio/anil-star-bright-crackers/screen-01"), cloudinaryImage("webdro/portfolio/anil-star-bright-crackers/screen-02")],
    tags: ["E-commerce", "CMS"], slug: "anil-star-bright-crackers", client: "Anil Star Bright Crackers", location: "India", delivered: "2026", services: ["E-commerce website", "Admin management"], stack: ["React", "Supabase", "Cloudinary"],
    intro: "A festive online shopping experience designed to make browsing a large product catalogue clear and engaging.",
    challenge: "The store needed a simple way for customers to explore products and for the business to manage catalogue content.",
    challengePoints: [{ title: "Easy product browsing", description: "Organise products so visitors can navigate the catalogue with less friction." }, { title: "Manageable content", description: "Support product and image updates through an administration workflow." }, { title: "Responsive shopping", description: "Keep the experience usable across mobile and desktop screens." }],
    solution: "A product-focused storefront with structured categories and an administration-ready content workflow.",
    impact: "A central online storefront for product discovery and catalogue management.",
    process: [{ title: "Structure", description: "Organise product categories and essential store information." }, { title: "Design", description: "Create a festive visual direction with clear product presentation." }, { title: "Build", description: "Implement the storefront and connect its content management layer." }]
  }
];

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" }
];
