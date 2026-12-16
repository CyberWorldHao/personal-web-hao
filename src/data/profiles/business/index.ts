import type { SiteProfile } from "../../profile";

const name = "Chong Wei Hao";
const role = "Full-Stack Developer";
const company = "Hornet Tech Pte Ltd";
const location = "Johor Bahru, Malaysia";
const address = "No. 7, Jalan Setia 12/22, Taman Setia Indah 81100, Johor Bahru, Johor, Malaysia.";
const companyLogo = { src: "/images/company-logo.png", alt: company };
const about = { label: "About me", href: "#about" };
const contact = { label: "Let’s talk", href: "#contact" };
const portfolio = { label: "Website", url: "https://ahaoahao.netlify.app/" };
const boardgame = { label: "See the site", href: "/haohaoboardgame/" };

const business: SiteProfile = {
  slug: "chongweihao",
  brand: {
    name, wordmark: name, tagline: role,
    logo: { src: "/marks/wei.svg", alt: "" },
    icon: "/marks/wei.svg", appleIcon: "/marks/wei.png",
  },
  seo: {
    title: `${name} — ${role}`,
    description: `${role} at ${company}, based in ${location}. Explore my web projects, development services and contact details.`,
    image: { src: "/images/og-share.jpg", alt: `${name} — ${role}` },
    organization: { name: company, logo: companyLogo.src },
  },
  theme: {
    palette: "silver",
    tokens: {
      "--accent": "#1257db", "--on-accent": "#fff",
      "--hero-blend": "multiply",
      "--hero-art": "radial-gradient(ellipse at 71% 31%, #fff 0%, transparent 42%), linear-gradient(112deg, #f9fafc 12%, #f1f4f9 53%, #d6e0ef 100%)",
      "--hero-rings": "1",
      "--ring-fill": "linear-gradient(148deg, #ffffffb3, #ffffff00 58%)",
      "--ring-shadow": "0 0 0 1px #ffffffb3, 0 0 0 5.5vw #ffffff33, 0 0 0 calc(5.5vw + 1px) #ffffff80",
    },
  },
  nav: [
    { label: "Overview", href: "#top" },
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
  action: contact,
  sections: [
    {
      type: "hero", id: "top", title: "Chong\nWei Hao", accent: ".", eyebrow: role,
      subtitle: "I build websites and web apps that feel effortless to use, from the first click to the final detail.",
      media: { src: "/images/profile.jpg", alt: `Portrait of ${name}`, position: "50% 0%" },
      layout: "split",
      primary: { label: "View my work", href: "#work" }, secondary: about,
      cue: { label: "Scroll to explore", href: "#work" }, location,
    },
    {
      type: "showcase", id: "work", eyebrow: "Portfolio", title: "Selected work",
      items: [
        {
          title: "Hao Hao’s Boardgame Heaven",
          text: "Choosing a game starts with two questions. How many people are coming, and how long can they stay? This community site lets guests narrow the shelf to games that fit their table, then ask for a seat.",
          tags: ["Community", "Game finder", "RSVP"],
          media: { src: "/images/boardgame-profile.jpg", alt: "" },
          preview: { src: "/images/boardgame-preview.png", alt: "The board game site with gathering and game finder links", ratio: "16/10" },
          link: boardgame,
        },
        {
          title: "A shareable business card",
          text: "A single link brings a person’s work, company and contact details together. Each profile has its own address and social preview, so a WhatsApp introduction is easy to pass along.",
          tags: ["Personal branding", "Static site", "Next.js"],
          media: { src: "/images/hero-bg.jpg", alt: "", position: "center 40%" },
          preview: { src: "/images/business-preview.png", alt: "Chong Wei Hao’s digital business card with portrait and links", ratio: "16/10" },
          link: { label: "Try sharing", href: "#share" },
        },
      ],
    },
    {
      type: "services", id: "services", background: "tint",
      eyebrow: "Services", title: "What I do",
      items: [
        { icon: "layers", title: "Web design", text: "Page structure, typography and responsive layouts shaped around what your visitors need to do.", link: contact },
        { icon: "code", title: "Full-stack development", text: "From an accessible interface to the APIs and data behind it, I build the pieces that make your web app work.", link: contact },
        { icon: "bolt", title: "Site improvements", text: "I trace slow pages, confusing forms and awkward mobile layouts back to their source and fix them.", link: contact },
      ],
    },
    {
      type: "about", id: "about", layout: "split", eyebrow: "About me", title: "Hi, I’m Wei Hao.",
      text: "I’m a full-stack developer based in Johor Bahru. I like working on both sides of a screen, figuring out what a visitor needs to see and how the system behind it should respond. Away from the keyboard, you’ll find me around a board game table.",
      media: { src: "/images/profile.jpg", alt: name, position: "50% 10%" },
      facts: [
        { label: "Positioning", value: role },
        { label: "Company", value: company, logo: companyLogo },
        { label: "Location", value: location },
      ],
    },
    {
      type: "testimonials", id: "testimonials", layout: "center", background: "dark",
      eyebrow: "Testimonials · Sample", title: "Client perspectives",
      items: [
        { text: "We can send one link after a meeting and our clients have everything they need to reach us.", by: "Illustrative feedback for the digital business card" },
      ],
    },
    {
      type: "faq", id: "faq", title: "Common questions", eyebrow: "FAQ", layout: "split",
      items: [
        { question: "What should I include in a project enquiry?", answer: "Tell me who the site is for, what a visitor should be able to do and any dates you’re working towards. A link to your current site is useful too." },
        { question: "Can we start with my existing website?", answer: "Yes. Share the URL and the part you’d most like to improve. We can look at the design, accessibility and performance together." },
        { question: "Can I update the content myself?", answer: "Yes. For a profile site like this one, you can update the words, images and order of sections in one profile file and rebuild." },
      ],
    },
    {
      type: "contact", id: "contact", eyebrow: "Contact", title: "Let’s connect",
      subtitle: "Have a project in mind? Tell me a little about it or suggest a time for a call.",
      background: "tint", email: "ahaoahao2000@gmail.com", phone: "+60 17-7296988",
      socials: [
        portfolio,
        { label: "LinkedIn", url: "https://www.linkedin.com/in/wei-hao-chong-32a29a211/" },
        { label: "GitHub", url: "https://github.com/CyberWorldHao" },
      ],
      locations: [{ label: address, url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` }],
      form: { subject: "Project enquiry", endpoint: process.env.BUSINESS_CONTACT_URL },
    },
    {
      type: "share", id: "share", layout: "center", eyebrow: "Share", title: "Pass this card along",
      subtitle: "Send a WhatsApp message with my details, or copy the link to this page.",
      message: `${name} — ${role} at ${company}. View my profile:`,
    },
  ],
  footer: {
    location, navigation: "Explore", socials: "Connect", top: "Back to top",
    extra: [{ label: "Contact", href: "#contact" }, { label: "Share", href: "#share" }],
  },
};

export default business;
