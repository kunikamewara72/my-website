import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram, MapPin, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import "./Pages.css";
import { BudgetFilter, DetailModal, EnquiryStatus, StatusTag, StudioContact, WhatsAppLink, clickable, useEnquiryForm } from "@/components/Details";
import { STUDIO, inBudget, dateParts, formatDate, formatPrice, paintingWhatsApp } from "@/constants/studio";
import { useArtists, useEvents, usePaintings } from "@/lib/api";
import { HeartButton, Wishlist } from "@/components/Wishlist";
import { BrandLogo } from "@/components/Logo";

export function ThemeToggle({ dark, onToggle }) {
  return <button className="theme-toggle" onClick={onToggle} data-testid="theme-toggle-button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? <Sun size={14} /> : <Moon size={14} />}</button>;
}

export function PageHeader({ dark, onToggle, onNavigate }) {
  const links = [["Home", "/"], ["Collection", "/collection"], ["Artists", "/artists"], ["Events", "/events"], ["Contact", "/contact"]];
  return <header className="page-nav"><BrandLogo onClick={(e) => { e.preventDefault(); onNavigate("/"); }} testId="page-brand-logo" /><nav>{links.map(([label, href]) => <a key={label} className={href !== "/" && window.location.pathname.startsWith(href) ? "page-nav-active" : ""} href={href} onClick={(e) => { e.preventDefault(); onNavigate(href); }} data-testid={`page-nav-${label.toLowerCase()}`}>{label}</a>)}</nav><ThemeToggle dark={dark} onToggle={onToggle} /></header>;
}

const PageIntro = ({ number, eyebrow, title, children }) => <section className="page-intro"><p className="eyebrow">{number} — {eyebrow}</p><h1>{title}</h1>{children && <p className="page-intro-copy">{children}</p>}</section>;

export function GalleryPage({ paintings, onOpen }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All works");
  const [budget, setBudget] = useState("any");
  const categories = ["All works", ...new Set(paintings.map((p) => p.category))];
  const list = paintings.filter((p) => inBudget(p, budget) && (filter === "All works" || p.category === filter) && `${p.title} ${p.artist} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageIntro number="01" eyebrow="The collection" title={<>Works with<br /><em>a pulse.</em></>} >A considered edit of original paintings, collected from independent artists across India. Every work is a one-of-one conversation between material and memory.</PageIntro><section className="page-content gallery-page"><div className="gallery-controls"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search artworks or artists" data-testid="page-gallery-search" /><div>{categories.map((category) => <button className={filter === category ? "selected-filter" : ""} key={category} onClick={() => setFilter(category)} data-testid={`page-filter-${category.toLowerCase().replaceAll(" ", "-")}`}>{category}</button>)}</div></div><BudgetFilter value={budget} onChange={setBudget} /><div className="full-gallery-grid">{list.map((work, index) => <motion.article key={work.id} className="gallery-work" data-testid={`page-work-${work.id}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}><div className="gallery-work-image" {...clickable(() => onOpen({ type: "painting", item: work }))} data-testid={`page-work-open-${work.id}`} aria-label={`View details of ${work.title}`}><img src={work.image} alt={`${work.title} by ${work.artist}`} /><span>{String(index + 1).padStart(2, "0")}</span><StatusTag painting={work} className="status-on-image" /></div><div className="gallery-work-meta"><div><h3>{work.title}</h3><p>{work.artist} · {work.category}</p></div><strong>{formatPrice(work.price)}</strong></div><div className="card-actions"><button className="mini-link" onClick={() => onOpen({ type: "painting", item: work })} data-testid={`page-work-details-${work.id}`}>View details <ArrowUpRight size={14} /></button><WhatsAppLink className="wa-mini" href={paintingWhatsApp(work)} testId={`page-work-whatsapp-${work.id}`}>WhatsApp enquiry</WhatsAppLink><HeartButton painting={work} testId={`page-work-save-${work.id}`} /></div></motion.article>)}</div>{!list.length && <p className="page-empty" data-testid="page-gallery-empty">No pieces found in this mood.</p>}</section></>;
}

export function ArtistsPage({ artists, paintings, onOpen }) {
  return <><PageIntro number="02" eyebrow="The artists" title={<>Meet the<br /><em>makers.</em></>} >The people behind every layer, mark and moment. We work closely with artists who look slowly and make with intention.</PageIntro><section className="page-content artist-page">{artists.map((artist, index) => <motion.article className="artist-profile" key={artist.id} data-testid={`artist-profile-${artist.id}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}><div className="artist-profile-image" {...clickable(() => onOpen({ type: "artist", item: artist }))} data-testid={`artist-open-${artist.id}`} aria-label={`View profile of ${artist.name}`}><img src={artist.image} alt={`${artist.name} artwork`} /></div><div className="artist-profile-copy"><p className="eyebrow">{String(paintings.filter((p) => p.artist_id === artist.id).length).padStart(2, "0")} works · {artist.place} · {artist.style}</p><h2>{artist.name}</h2><p>{artist.bio}</p><button className="text-link" onClick={() => onOpen({ type: "artist", item: artist })} data-testid={`artist-works-${artist.id}`}>View profile & works <ArrowUpRight size={15} /></button></div></motion.article>)}</section></>;
}

export function EventsPage({ events, onOpen }) {
  const [next, ...rest] = events;
  if (!next) return null;
  return <><PageIntro number="03" eyebrow="The calendar" title={<>Gather around<br /><em>good art.</em></>} >Open studios, slow workshops and evenings made for looking closer. Join us in Udaipur.</PageIntro><section className="page-content events-page"><div className="event-feature"><img src={next.image} alt={`${next.title} ${next.type.toLowerCase()}`} /><div><p className="eyebrow">Next {next.type.toLowerCase()} · {formatDate(next.date)}</p><h2>{next.title}</h2><p>{next.summary} {next.time}.</p><button className="dark-button" onClick={() => onOpen({ type: "event", item: next })} data-testid="event-register-button">Details & reserve <ArrowUpRight size={16} /></button></div></div><div className="event-page-list">{rest.map((event) => { const [day, month] = dateParts(event.date); return <article key={event.id} className="event-row" {...clickable(() => onOpen({ type: "event", item: event }))} data-testid={`event-open-${event.id}`}><span>{day}<br /><small>{month}</small></span><div><p className="eyebrow">{event.type}</p><h3>{event.title}</h3><p>{event.summary}</p></div><ArrowUpRight /></article>; })}</div></section></>;
}

export function ContactPage() {
  const { status, onSubmit } = useEnquiryForm();
  return <><PageIntro number="04" eyebrow="Find your way here" title={<>Make space<br /><em>for art.</em></>} >Whether you’re looking for a work, a custom commission or just a good conversation, we’d love to hear from you.</PageIntro><section className="page-content contact-page"><div className="contact-card"><div><p className="eyebrow">The studio</p><h2>Come say<br /><em>hello.</em></h2><StudioContact className="contact-links" testPrefix="page-contact" /></div><form onSubmit={onSubmit}><p className="eyebrow">Start a conversation</p><input required name="name" placeholder="Your name" data-testid="page-contact-name" /><input required name="email" type="email" placeholder="Your email" data-testid="page-contact-email" /><select name="topic" defaultValue="Artwork enquiry" data-testid="page-contact-topic"><option>Artwork enquiry</option><option>Custom painting</option><option>Studio visit</option><option>Workshop</option></select><textarea required name="message" rows="4" placeholder="Tell us a little more..." data-testid="page-contact-message" /><button className="dark-button" type="submit" disabled={status === "sending"} data-testid="page-contact-submit">{status === "sending" ? "Sending..." : "Send enquiry"} <ArrowUpRight size={16} /></button><EnquiryStatus status={status} testId="page-contact" /></form></div></section></>;
}

export function PageRouterView({ page, dark, onToggle, onNavigate }) {
  const [detail, setDetail] = useState(null);
  const paintings = usePaintings();
  const artists = useArtists();
  const events = useEvents();
  const slug = page.startsWith("/collection/") ? page.split("/")[2] : null;
  const shared = slug && paintings.find((p) => p.slug === slug);
  useEffect(() => {
    if (!shared) return;
    setDetail({ type: "painting", item: shared });
    document.title = `${shared.title} by ${shared.artist} | Rachivyora Udaipur`;
  }, [shared]);
  const closeDetail = () => { setDetail(null); if (slug) onNavigate("/collection"); };
  const content = page.startsWith("/collection") ? <GalleryPage paintings={paintings} onOpen={setDetail} /> : page === "/artists" ? <ArtistsPage artists={artists} paintings={paintings} onOpen={setDetail} /> : page === "/events" ? <EventsPage events={events} onOpen={setDetail} /> : <ContactPage />;
  return <div className="page-shell"><PageHeader dark={dark} onToggle={onToggle} onNavigate={onNavigate} /><main>{content}</main><footer className="page-footer"><a href="/" onClick={(e) => { e.preventDefault(); onNavigate("/"); }} data-testid="page-footer-home">Rachivyora</a><span>Where art meets soul · Udaipur</span><div className="footer-links">{STUDIO.googleProfileUrl && <a href={STUDIO.googleProfileUrl} target="_blank" rel="noreferrer" data-testid="page-footer-google-profile"><MapPin size={14} /> Google</a>}<a href={`tel:${STUDIO.phoneTel}`} data-testid="page-footer-phone">{STUDIO.phoneDisplay}</a>{STUDIO.instagramUrl && <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" data-testid="page-footer-instagram" aria-label="Instagram"><Instagram size={14} /></a>}</div></footer><Wishlist paintings={paintings} onOpen={setDetail} /><DetailModal detail={detail} onClose={closeDetail} onOpen={setDetail} paintings={paintings} artists={artists} /></div>;
}
