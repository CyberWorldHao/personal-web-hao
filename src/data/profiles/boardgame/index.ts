import type { SiteProfile } from "../../profile";

const name = "浩浩桌游天地";
const tagline = "Hao Hao's Boardgame Heaven";
const join = { label: "Join our Community", url: "https://wa.link/1ylfu0" };
const board = { src: "/images/boardgame-bg.jpg", alt: "A board game in progress with friends around the table" };
const tray = { src: "/images/boardgame-profile.jpg", alt: "A player sorting wooden pieces from a game box" };
const dice = { src: "/images/boardgame-logo.jpg", alt: "Bright dice and wooden pawns on a map" };
const venues = ["Seri Austin McDonald’s", "Mount Austin McDonald’s"];
const location = "Johor Bahru, Malaysia";

const boardgame: SiteProfile = {
  slug: "haohaoboardgame",
  brand: {
    name, wordmark: name, tagline, logo: { src: "/marks/dice.svg", alt: "" },
    icon: "/marks/dice.svg", appleIcon: "/marks/dice.png",
  },
  seo: {
    title: `${name} — ${tagline}`,
    description: `Join ${tagline} for board games in ${location}. Explore the game shelf, meet your host and find a seat at the next gathering.`,
    image: board,
  },
  theme: {
    palette: "brown",
    tokens: {
      "--bg": "#fffaf2", "--surface": "#fffdf9", "--tint": "#f5eadb",
      "--ink": "#302018", "--muted": "#70513e", "--accent": "#a53c0d",
      "--on-accent": "#fff", "--dark-bg": "#281b15", "--dark-surface": "#39271e",
      "--dark-ink": "#fffaf2", "--dark-muted": "#e2cdbb", "--dark-accent": "#ffb154",
      "--dark-on-accent": "#281b15", "--radius": "1.5rem",
      "--hero-art": "linear-gradient(90deg, #1c100bf5, #26160dbd 46%, #24130a33 100%)",
      "--hero-mobile-art": "linear-gradient(0deg, #20120bf5, #251609b8 70%, #25160975)",
      "--hero-accent": "#ffb154",
      "--shadow": "0 12px 36px #602c0c0c, 0 3px 0 #602c0c10",
    },
  },
  nav: [
    { label: "Overview", href: "#top" }, { label: "Gatherings", href: "#events" },
    { label: "Games", href: "#games" }, { label: "Host", href: "#about" },
    { label: "Gallery", href: "#gallery" }, { label: "FAQ", href: "#faq" },
  ],
  action: { label: "Join us", href: "#contact" },
  sections: [
    {
      type: "hero", id: "top", layout: "wide", background: "dark",
      eyebrow: tagline, title: "Game night,\nelevated", accent: ".",
      subtitle: "Come solo or bring a friend. We’ll teach the rules, deal you in and save you a seat in Johor Bahru.",
      primary: { label: "Next gathering", href: "#events" },
      secondary: { label: "Browse games", href: "#games" },
      media: board, location, cue: { label: "Scroll to explore", href: "#events" },
    },
    {
      type: "events", id: "events", eyebrow: "Upcoming gatherings", title: "Next at the table",
      subtitle: "Check with the host for confirmed dates and seats before heading over.",
      locale: "en-MY", timeZone: "Asia/Kuala_Lumpur",
      labels: { available: "seats left", full: "Full", sample: "Sample session", timeZone: "MYT", rsvp: "RSVP" },
      items: [
        { title: "Saturday strategy night", start: "2027-01-16T19:00:00+08:00", end: "2027-01-16T22:00:00+08:00", venue: venues[0], address: location, seats: 4, sample: true },
        { title: "Sunday social games", start: "2027-01-24T14:00:00+08:00", end: "2027-01-24T17:00:00+08:00", venue: venues[1], address: location, seats: 6, sample: true },
      ],
    },
    {
      type: "highlights", id: "how", title: "How it works", eyebrow: "Your first night", background: "tint",
      items: [
        { icon: "chat", title: "Ask for a seat", text: "Pick a session and send an RSVP. Wait for a reply with the table details." },
        { icon: "users", title: "Find your people", text: "Look for the game boxes at the café. Tell us what you enjoy or ask for a recommendation." },
        { icon: "dice", title: "Play a round", text: "We explain the rules and play an open first turn so you can learn as you go." },
      ],
    },
    {
      type: "catalog", id: "games", title: "The game shelf", eyebrow: "Game library", background: "dark",
      subtitle: "Pick a game for your group. Ask the host which boxes are coming along this time.",
      labels: {
        search: "Search games or tags", players: "Players", duration: "Duration", complexity: "Complexity",
        genre: "Genre", reset: "Clear filters", empty: "No games fit yet. Try a longer playing time or fewer filters.",
        minutes: "min", upTo: "Up to", results: "Games found",
      },
      items: [
        { title: "Azul", players: [2,4], minutes: 45, complexity: "Medium", genre: "Abstract", tags: ["Patterns", "Tiles"] },
        { title: "Codenames", players: [4,8], minutes: 15, complexity: "Light", genre: "Party", tags: ["Words", "Teams"] },
        { title: "Ticket to Ride", players: [2,5], minutes: 60, complexity: "Light", genre: "Strategy", tags: ["Routes", "Trains"] },
        { title: "The Crew", players: [3,5], minutes: 20, complexity: "Medium", genre: "Cooperative", tags: ["Cards", "Space"] },
        { title: "Wingspan", players: [1,5], minutes: 70, complexity: "Medium", genre: "Strategy", tags: ["Nature", "Cards"] },
        { title: "Brass: Birmingham", players: [2,4], minutes: 120, complexity: "Heavy", genre: "Strategy", tags: ["Economy", "Industry"] },
      ],
    },
    {
      type: "team", id: "about", title: "Meet your host", eyebrow: "Community", layout: "split",
      items: [{ name: "Chong Wei Hao", role: "Host · " + name, media: tray,
        bio: "I started this gathering to share the best part of a new game, the moment everyone gets the hang of it. Come as you are. I’ll help you find a table." }],
    },
    {
      type: "gallery", id: "gallery", background: "tint", eyebrow: "Gallery", title: "Around the table",
      items: [
        { media: board, caption: "Planning the next move" },
        { media: dice, caption: "A handful of possibilities" },
        { media: tray, caption: "Setting up for another round" },
      ],
    },
    {
      type: "faq", id: "faq", title: "Before you join", eyebrow: "FAQ", layout: "split",
      items: [
        { question: "Can I come on my own?", answer: "Yes. Tell us it’s your first time and we’ll introduce you to the other players." },
        { question: "Do I need to know the rules?", answer: "No. We walk everyone through the game at the table before the first turn." },
        { question: "Where do we meet?", answer: `We play at ${venues.join(" or ")}. Watch for the host’s reply confirming the venue and time.` },
        { question: "Does an RSVP reserve my seat?", answer: "It’s a request. Your seat is confirmed when you hear back from the host." },
      ],
    },
    {
      type: "contact", id: "contact", eyebrow: "Contact & RSVP", title: "Join the table",
      subtitle: "Choose a gathering or send a question. Wait for the host to confirm your seat.",
      background: "dark", email: "ahaoahao2000@gmail.com", phone: "+60 17-7296988",
      locations: venues.map(label => ({ label, url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label + ", " + location)}` })),
      socials: [{ label: "Instagram", url: "https://www.instagram.com/cwhao2000?stkn=MTZtbDc5YXBpY2ZrdQ==" }, join],
      form: { subject: tagline, rsvp: true, endpoint: process.env.BOARDGAME_CONTACT_URL, labels: { submit: "Send request" } },
    },
    {
      type: "share", id: "share", title: "Bring a friend", eyebrow: "Share", layout: "center",
      subtitle: "Invite someone to game night on WhatsApp, or copy the link to this page.",
      message: `Join me at ${name} — ${tagline}.`, labels: { share: "Share on WhatsApp" },
    },
  ],
  footer: {
    location, navigation: "Explore", socials: "Community", top: "Back to top",
    extra: [{ label: "Contact", href: "#contact" }, { label: "Share", href: "#share" }],
  },
};

export default boardgame;
