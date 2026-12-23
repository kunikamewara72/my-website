import { useEffect, useMemo, useRef, useState } from "react";
import "@/App.css";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, ChevronDown, MapPin, Menu, MessageCircle, Search, X } from "lucide-react";
import { PageRouterView, ThemeToggle } from "@/pages/Pages";
import { BudgetFilter, DetailModal, EnquiryStatus, StatusTag, StudioContact, WhatsAppLink, clickable, useEnquiryForm } from "@/components/Details";
import { STUDIO, inBudget, dateParts, formatPrice, generalWhatsApp, paintingWhatsApp } from "@/constants/studio";
import { useArtists, useEvents, usePaintings } from "@/lib/api";
import { HeartButton, Wishlist } from "@/components/Wishlist";
import { BrandLogo } from "@/components/Logo";

const images = {
  hero: "https://images.unsplash.com/photo-1531132076534-0120b6aa12cd?q=85&w=1600&auto=format&fit=crop",
  pottery: "https://images.unsplash.com/photo-1783033870222-25fcc2008cb1?q=85&w=1000&auto=format&fit=crop",
};
const categories = ["All works", "Abstract Art", "Canvas Painting", "Traditional Art", "Modern Art", "Landscape", "Portrait", "Handmade Art"];

const Reveal = ({ children, className = "", delay = 0 }) => <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .8, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;

const Logo = ({ light = false }) => <BrandLogo light={light} href="#home" testId="brand-logo" />;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState(() => window.location.pathname === "/" ? "/" : window.location.pathname);
  const [dark, setDark] = useState(() => localStorage.getItem("grihum-theme") === "dark");
  const [activeCategory, setActiveCategory] = useState("All works");
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("any");
  const [detail, setDetail] = useState(null);
  const paintings = usePaintings();
  const artists = useArtists();
  const events = useEvents();
  const { status, onSubmit } = useEnquiryForm();
  const featured = paintings.find((p) => p.id === 4);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 130]);

  const openPage = (path) => { window.history.pushState({}, "", path); setPage(path); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  useEffect(() => {
    const handlePopState = () => setPage(window.location.pathname === "/" ? "/" : window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    document.title = "Rachivyora — Where Art Meets Soul";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", "Rachivyora Udaipur — original paintings, Rajasthani traditional art, handmade artwork and custom paintings in Rajasthan. कला और आत्मा का सुंदर संगम.");
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let rafId;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(rafId); lenis.destroy(); window.removeEventListener("popstate", handlePopState); };
  }, []);

  useEffect(() => {
    const seo = {
      "/": ["Rachivyora Udaipur — Where Art Meets Soul", "Original paintings, Rajasthani art, handmade artwork and custom paintings from Rachivyora in Udaipur."],
      "/collection": ["Original Paintings & Rajasthani Art | Rachivyora Udaipur", "Explore original paintings, abstract art, traditional Rajasthani art and handmade artwork from Udaipur."],
      "/artists": ["Artists & Contemporary Makers | Rachivyora", "Meet the independent artists and contemporary makers creating original artwork in Rajasthan and Udaipur."],
      "/events": ["Art Workshops & Exhibitions in Udaipur | Rachivyora", "Join art workshops, open studios and exhibitions at Rachivyora, Udaipur."],
      "/contact": ["Contact Rachivyora Udaipur", "Enquire about original paintings, custom artwork, studio visits and art workshops in Udaipur, Rajasthan."]
    }[page] || [];
    if (seo.length) {
      document.title = seo[0];
      document.querySelector('meta[name="description"]')?.setAttribute("content", seo[1]);
    }
  }, [page]);

  useEffect(() => { document.documentElement.classList.toggle("dark-mode", dark); localStorage.setItem("grihum-theme", dark ? "dark" : "light"); }, [dark]);

  const filtered = useMemo(() => paintings.filter((p) => inBudget(p, budget) && (activeCategory === "All works" || p.category === activeCategory || (activeCategory === "Canvas Painting" && p.category === "Abstract Art")) && `${p.title} ${p.artist} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [paintings, activeCategory, search, budget]);
  const go = (id) => { document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  if (page !== "/") return <PageRouterView page={page} dark={dark} onToggle={() => setDark((value) => !value)} onNavigate={openPage} />;

  return <div className="site-shell">
    <header className="nav" data-testid="site-navigation"><Logo /><nav className={menuOpen ? "nav-open" : ""}>{[["Collection", "/collection"], ["Our story", "#story"], ["Artists", "/artists"], ["Events", "/events"], ["Visit us", "/contact"]].map(([label, href]) => <a key={label} href={href} onClick={(event) => { if (href.startsWith("/")) { event.preventDefault(); openPage(href); } else setMenuOpen(false); }} data-testid={`nav-${label.replace(" ", "-")}`}>{label}</a>)}<button className="nav-inquire" onClick={() => go("#contact")} data-testid="nav-enquire-button">Enquire <ArrowUpRight size={15} /></button><ThemeToggle dark={dark} onToggle={() => setDark((value) => !value)} /></nav><button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} data-testid="mobile-menu-button" aria-label="Open menu">{menuOpen ? <X /> : <Menu />}</button></header>

    <main>
      <section id="home" className="hero" ref={heroRef} data-testid="hero-section">
        <motion.div className="hero-image-wrap" style={{ y: heroY }}><img src={images.hero} alt="Textured earthy abstract painting" /><div className="hero-grain" /></motion.div>
        <div className="hero-copy"><p className="eyebrow hero-eyebrow">A contemporary art house · Udaipur</p><h1><span>Where</span><span>art meets</span><span className="indent">soul<span className="dot">.</span></span></h1><p className="hero-note">Original works for spaces<br />with something to say.</p><a className="circle-link" href="#collection" data-testid="shop-paintings-button"><span>Explore<br />the collection</span><ArrowUpRight size={22} /></a></div>
        <div className="hero-side-note">Est. 2024 <span /> Rajasthan, India</div><div className="hero-scroll">Scroll to wander <ChevronDown size={16} /></div>
      </section>

      <div className="marquee" aria-label="brand statement"><div className="marquee-track">ORIGINALS / SLOW ART / MADE IN UDAIPUR / ORIGINALS / SLOW ART / MADE IN UDAIPUR /</div></div>

      <section id="story" className="story section-pad"><Reveal className="section-head"><p className="eyebrow">01 — Our point of view</p><h2>Art that feels<br /><em>like coming home.</em></h2></Reveal><div className="story-grid"><Reveal delay={.1}><p className="lead-copy">Rachivyora is a quiet corner of Udaipur where colour, material and memory come together.</p></Reveal><Reveal delay={.2}><p className="body-copy">We work with artists who look slowly — at the lake before sunrise, the shadow inside a courtyard, the way pigment settles into handmade canvas. Every piece is chosen for the feeling it leaves behind.</p><a href="#contact" className="text-link" data-testid="story-contact-link">Meet the studio <ArrowUpRight size={16} /></a></Reveal></div></section>

      <section id="collection" className="collection section-pad"><Reveal className="section-head collection-head"><div><p className="eyebrow">02 — The collection</p><h2>Pieces with<br /><em>a pulse.</em></h2></div><p className="section-caption">Small-batch originals, collected<br />from independent Indian artists.</p></Reveal><div className="collection-tools"><div className="search-box"><Search size={17} /><input data-testid="painting-search-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the collection" /></div><div className="category-scroll">{categories.map((cat) => <button key={cat} className={activeCategory === cat ? "category-active" : ""} onClick={() => setActiveCategory(cat)} data-testid={`category-${cat.toLowerCase().replaceAll(" ", "-")}`}>{cat}</button>)}</div></div><BudgetFilter value={budget} onChange={setBudget} /><div className="painting-grid">{filtered.map((painting, i) => <Reveal key={painting.id} delay={i * .08}><article className="painting-card" data-testid={`painting-card-${painting.id}`}><button className="painting-image" onClick={() => setDetail({ type: "painting", item: painting })} data-testid={`painting-view-${painting.id}`} aria-label={`View details of ${painting.title}`}><img src={painting.image} alt={`${painting.title} by ${painting.artist}`} /><span className="view-badge">View piece <ArrowUpRight size={14} /></span><span className="painting-number">0{i + 1}</span><StatusTag painting={painting} className="status-on-image" /></button><div className="painting-meta"><div><h3>{painting.title}</h3><p>{painting.artist} · {painting.medium}</p></div><strong>{formatPrice(painting.price)}</strong></div><p className="painting-size">{painting.size}</p><div className="card-actions"><WhatsAppLink className="wa-mini" href={paintingWhatsApp(painting)} testId={`painting-whatsapp-${painting.id}`}>WhatsApp enquiry</WhatsAppLink><HeartButton painting={painting} testId={`painting-save-${painting.id}`} /></div></article></Reveal>)}</div>{!filtered.length && <p className="empty-state" data-testid="empty-search-state">No works found — try another feeling.</p>}</section>

      {featured && <section className="feature-piece"><div className="feature-image" {...clickable(() => setDetail({ type: "painting", item: featured }))} data-testid="featured-piece-image" aria-label={`View details of ${featured.title}`}><img src={featured.image} alt={`${featured.title} artwork`} /></div><Reveal className="feature-copy"><p className="eyebrow">Piece of the month</p><h2>The Blue<br /><em>Courtyard</em></h2><p>{featured.description} One-of-one, made with natural pigments.</p><div className="feature-details"><span>{featured.artist}<br /><b>Traditional / {featured.year}</b></span><span>{featured.size}<br /><b>{formatPrice(featured.price)}</b></span></div><button className="dark-button" onClick={() => setDetail({ type: "painting", item: featured })} data-testid="featured-piece-button">View the piece <ArrowUpRight size={16} /></button></Reveal></section>}

      <section id="artists" className="artists section-pad"><Reveal className="section-head"><p className="eyebrow">03 — The hands behind it</p><h2>Meet the<br /><em>makers.</em></h2></Reveal><div className="artist-grid">{artists.slice(0, 2).map((artist, i) => <Reveal key={artist.id} delay={i * .1}><div className="artist-card" {...clickable(() => setDetail({ type: "artist", item: artist }))} data-testid={`home-artist-${artist.id}`} aria-label={`View profile of ${artist.name}`}><div className={`artist-photo ${i ? "artist-offset" : ""}`}><img src={artist.image} alt={`${artist.name} artwork`} /></div><div className="artist-label"><h3>{artist.name}</h3><p>{artist.style} · {artist.place}</p></div></div></Reveal>)}<Reveal delay={.2}><div className="artist-bio"><span className="artist-count">{String(artists.length).padStart(2, "0")}</span><p>Independent artists, each with a distinct language. We believe the story behind the work is part of the work.</p><a href="#contact" className="text-link" data-testid="artist-enquire-link">Start a conversation <ArrowUpRight size={16} /></a></div></Reveal></div></section>

      <section className="custom-section"><div className="custom-inner"><Reveal><p className="eyebrow eyebrow-light">04 — Made for you</p><h2>A wall waiting<br /><em>for its story.</em></h2><p>Have a feeling in mind? Our custom commissions turn memories, places and colour palettes into a piece that belongs only to you.</p><button className="light-button" onClick={() => go("#contact")} data-testid="custom-commission-button">Enquire about a commission <ArrowUpRight size={16} /></button></Reveal><div className="custom-orbit"><span>Commission<br />something<br /><em>personal</em></span></div></div></section>

      <section className="events section-pad"><Reveal className="section-head"><p className="eyebrow">05 — Gatherings</p><h2>Come as you are.<br /><em>Leave inspired.</em></h2></Reveal><div className="event-list">{events.slice(0, 2).map((event, i) => { const [day, month] = dateParts(event.date); return <Reveal key={event.id} delay={i * .1}><article className="event-row" {...clickable(() => setDetail({ type: "event", item: event }))} data-testid={`home-event-${event.id}`}><span className="event-date">{day} <small>{month}</small></span><div><p className="eyebrow">{event.type}</p><h3>{event.title}</h3><p>{event.summary}</p></div><ArrowUpRight /></article></Reveal>; })}</div></section>

      <section id="contact" className="contact"><div className="contact-visual"><img src={images.pottery} alt="Handmade terracotta vessel" /><div className="contact-stamp">GH<br /><span>UES</span></div></div><div className="contact-content"><Reveal><p className="eyebrow">06 — Find your way here</p><h2>Let’s make<br /><em>space for art.</em></h2><p className="contact-intro">Tell us what caught your eye, or just come say hello.</p><form onSubmit={onSubmit} className="contact-form"><input data-testid="contact-name-input" name="name" required placeholder="Your name" /><input data-testid="contact-email-input" name="email" type="email" required placeholder="Email address" /><textarea data-testid="contact-message-input" name="message" required placeholder="I’m curious about..." rows="2" /><button className="dark-button" type="submit" disabled={status === "sending"} data-testid="contact-submit-button">{status === "sending" ? "Sending..." : "Send enquiry"} <ArrowUpRight size={16} /></button><EnquiryStatus status={status} testId="contact" /></form><StudioContact className="contact-info" testPrefix="contact" /></Reveal></div></section>
    </main>
    <footer><Logo light /><p>© {new Date().getFullYear()} Rachivyora <span>Where art meets soul.</span></p>{STUDIO.googleProfileUrl && <a className="icon-link" href={STUDIO.googleProfileUrl} target="_blank" rel="noreferrer" data-testid="footer-google-profile-link"><MapPin size={14} /> Find us on Google</a>}<button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} data-testid="back-to-top-button">Back to top ↑</button></footer>

    <Wishlist paintings={paintings} onOpen={setDetail} />
    <DetailModal detail={detail} onClose={() => setDetail(null)} onOpen={setDetail} paintings={paintings} artists={artists} />
    <a className="floating-whatsapp" href={generalWhatsApp()} target="_blank" rel="noreferrer" data-testid="floating-whatsapp-button" aria-label="Enquire on WhatsApp"><MessageCircle size={20} /></a>
  </div>;
}

export default App;
