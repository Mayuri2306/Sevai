import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDownRight, ArrowUpRight, ChevronDown, CircleCheck, Clock3, Factory,
  Instagram, MapPin, Menu, MessageCircle, Package, Phone, ShieldCheck,
  Sparkles, Star, X, Wheat, Weight
} from "lucide-react";
import "@/App.css";

const SOURCE_URL = "https://customer-assets-39nsmqrw.emergentagent.net/job_181628df-2b6d-45c4-b901-666e8d4e7444/artifacts/1270aa9f4125b364_lakshmi_sevai_website_with_logo.html";
const BUSINESS_WHATSAPP = "+91 88159 17136"; // Add the verified number in one place before launch.
const images = {
  hero: "https://images.unsplash.com/photo-1722032393693-691b59565eaf?crop=entropy&cs=srgb&fm=jpg&q=85",
  flour: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?crop=entropy&cs=srgb&fm=jpg&q=85",
  raw: "https://images.unsplash.com/photo-1615230892109-ae38ab7e8a64?crop=entropy&cs=srgb&fm=jpg&q=85",
  factory: "https://images.unsplash.com/photo-1793311270279-5e9f67e47f7a?crop=entropy&cs=srgb&fm=jpg&q=85",
};
const services = [
  { id: "processing", index: "01", icon: Wheat, title: "Apna Aata Lao, Sevai Banwao!", label: "Custom processing", body: "Bring cleaned wheat, maida or suji and we’ll shape it into fresh sevai using commercial-grade machinery.", image: images.flour, tone: "sand" },
  { id: "wheat", index: "02", icon: Package, title: "Wheat Sevai (Gehu)", label: "Retail & wholesale", body: "Ready-to-cook wheat sevai in convenient 500 g, 1 kg, 5 kg and bulk quantities. Ask about current availability.", image: images.raw, tone: "cream" },
  { id: "maida", index: "03", icon: Sparkles, title: "Maida Sevai", label: "Ready to cook", body: "Fine maida-based sevai for everyday meals, kheer and family-favourite recipes. Ask about available pack sizes.", image: images.hero, tone: "amber" },
  { id: "rawa", index: "04", icon: Wheat, title: "Rawa Sevai", label: "Ready to cook", body: "Rawa-based sevai with a familiar texture, suitable for a variety of sweet and savoury preparations.", image: images.flour, tone: "brown" },
  { id: "aata-maida", index: "05", icon: Package, title: "Aata Maida Sevai", label: "Product variety", body: "A sevai variety made with aata and maida. Contact us for current availability and quantity options.", image: images.raw, tone: "cream" },
  { id: "rawa-aata", index: "06", icon: Wheat, title: "Rawa Aata Sevai", label: "Product variety", body: "A blend-style sevai variety combining rawa and aata. Enquire about pack sizes and bulk orders.", image: images.flour, tone: "sand" },
  { id: "wholesale", index: "07", icon: Factory, title: "Bulk & Event Orders", label: "Bulk orders", body: "Planning a wedding, festival or catering order? We welcome enquiries from kirana stores, caterers and event organisers.", image: images.factory, tone: "brown" },
];
const faqs = [
  ["What is the minimum quantity for custom flour processing?", "Please share your quantity on WhatsApp so the team can confirm the minimum and available slot for your flour."],
  ["How much time does sevai processing take?", "Processing and drying time can vary by quantity and weather. We’ll confirm the expected collection time when your slot is booked."],
  ["Which types of flour are accepted?", "Cleaned wheat flour, maida and suji can be discussed for processing. Please confirm your flour type before visiting."],
  ["Can I bring my own wheat flour?", "Yes, custom flour-to-sevai processing is the core service. Bring clean flour after confirming a booking slot."],
  ["Do you supply wholesale to kirana stores?", "Yes, wholesale enquiries are welcome. Share your approximate quantity and service area for a custom conversation."],
  ["Do you accept wedding and bulk orders?", "Yes, event and bulk requirements can be planned in advance, subject to slot availability."],
  ["Is local delivery available?", "Local delivery is subject to availability. Select delivery in the form and confirm the details on WhatsApp."],
];

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Logo({ src }) {
  return <div className="brand-lockup"><div className="brand-image">{src ? <img src={src} alt="Lakshmi Sevai official logo" data-testid="official-logo" /> : <span className="fallback-mark">L</span>}</div><span>Lakshmi <em>Sevai</em></span></div>;
}

function WhatsAppButton({ children = "WhatsApp enquiry", className = "" }) {
  const [open, setOpen] = useState(false);
  const handle = () => {
    if (!BUSINESS_WHATSAPP) { setOpen(true); return; }
    window.open(`https://wa.me/${BUSINESS_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Lakshmi Sevai, I would like to enquire about sevai.")}`, "_blank", "noopener,noreferrer");
  };
  return <><button type="button" className={`button button-green ${className}`} onClick={handle} data-testid="whatsapp-cta"><MessageCircle size={17} />{children}<ArrowUpRight size={15} /></button><AnimatePresence>{open && <motion.div className="notice" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><strong>WhatsApp number coming soon.</strong><span>Please add the verified business number to activate direct chat.</span><button onClick={() => setOpen(false)} aria-label="Close notice" data-testid="close-whatsapp-notice"><X size={16} /></button></motion.div>}</AnimatePresence></>;
}

function App() {
  const [logo, setLogo] = useState("");
  const [menu, setMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "Custom Flour Processing", quantity: "", date: "", delivery: "Self-Pickup at Unit", notes: "" });

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    fetch(SOURCE_URL).then((r) => r.text()).then((html) => { const match = html.match(/data:image\/webp;base64,[^"']+/); if (match) setLogo(match[0]); }).catch(() => {});
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  const quantityCopy = useMemo(() => form.quantity ? `${form.quantity} kg requested · final pricing confirmed on WhatsApp` : "Add a quantity to see your booking summary", [form.quantity]);
  const update = (e) => setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (!BUSINESS_WHATSAPP) { setSent(true); return; }
    const message = [`*Lakshmi Sevai Booking Enquiry*`, `Name: ${form.name}`, `Phone: ${form.phone}`, `Service: ${form.service}`, `Quantity: ${form.quantity} kg`, `Preferred date: ${form.date}`, `Pickup / delivery: ${form.delivery}`, `Notes: ${form.notes || "—"}`].join("\n");
    window.open(`https://wa.me/${BUSINESS_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return <div className="site-shell">
    <header className="header"><a href="#home" aria-label="Lakshmi Sevai home" data-testid="home-link"><Logo src={logo} /></a><nav className={menu ? "nav open" : "nav"} aria-label="Primary navigation">{[["Services", "services"], ["Our way", "why"], ["Process", "process"], ["Contact", "contact"]].map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => setMenu(false)} data-testid={`nav-${id}`}>{label}</a>)}<WhatsAppButton>Talk on WhatsApp</WhatsAppButton></nav><button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" data-testid="mobile-menu-button">{menu ? <X /> : <Menu />}</button></header>

    <main>
      <section className="hero" id="home"><div className="hero-grid"><div className="hero-copy"><motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>Harda district · MP · Since day one</motion.p><h1 className="kinetic-title"><span>Fresh.</span><span>Hygienic.</span><span>Purely <i>Sevai.</i></span></h1><motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>Commercial sevai manufacturing and custom flour-to-sevai processing, made with the warmth of home and the precision of a trusted local unit.</motion.p><motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}><WhatsAppButton>Book / order on WhatsApp</WhatsAppButton><a className="button button-quiet" href="#services" data-testid="hero-services-link">Explore the work <ArrowDownRight size={16} /></a></motion.div><div className="hero-footnote"><span><CircleCheck size={15} /> Clean flour handling</span><span><CircleCheck size={15} /> Transparent weighing</span></div></div><div className="hero-visual"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><motion.div className="hero-photo" initial={{ scale: 1.12, rotate: 2 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1.6, ease: [.22, 1, .36, 1] }}><img src={images.hero} alt="Fresh sevai in a traditional bowl" /></motion.div><motion.div className="hero-sticker" animate={{ y: [0, -8, 0], rotate: [-5, -3, -5] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span>आटा से</span><strong>सेवाई</strong></motion.div><div className="hero-caption"><span>01 / 04</span><strong>Made fresh, close to home.</strong></div></div></div><div className="scroll-cue"><span>Scroll to discover</span><ArrowDownRight size={16} /></div></section>

      <div className="marquee" aria-label="Lakshmi Sevai qualities"><div className="marquee-track">Harda quality <b>✳</b> Custom milling <b>✳</b> Honest weighing <b>✳</b> Local supply <b>✳</b> Har­da quality <b>✳</b> Custom milling <b>✳</b> Honest weighing <b>✳</b> Local supply <b>✳</b></div></div>
      <section className="trust-badges" aria-label="Business trust badges"><span data-testid="trust-hygienic"><CircleCheck size={17} /> Hygienic Processing</span><span data-testid="trust-udyam"><CircleCheck size={17} /> Government Udyam Registered MSME</span><span data-testid="trust-fssai"><CircleCheck size={17} /> FSSAI Licensed</span></section>

      <section className="section services-section" id="services"><Reveal><div className="section-intro"><p className="kicker">What we make possible</p><h2>From your flour to a better <em>everyday.</em></h2><p>One unit for fresh ready-made sevai, custom processing and the bulk supply that keeps local kitchens moving.</p></div></Reveal><div className="service-grid">{services.map((service, i) => { const Icon = service.icon; return <Reveal delay={i * .08} key={service.id}><article className={`service-card ${service.tone}`}><div className="service-top"><span className="service-index">{service.index}</span><Icon size={21} strokeWidth={1.5} /></div><div className="service-image"><img src={service.image} alt={service.label} loading="lazy" /></div><p className="service-label">{service.label}</p><h3>{service.title}</h3><p className="service-body">{service.body}</p><button type="button" className="text-link" onClick={() => document.querySelector("#booking")?.scrollIntoView()} data-testid={`service-${service.id}-cta`}>Start an enquiry <ArrowUpRight size={15} /></button></article></Reveal>; })}</div></section>

      <section className="section dark-section" id="why"><div className="dark-intro"><Reveal><p className="kicker light">The Lakshmi standard</p><h2>Old-world care.<br /><em>Modern control.</em></h2></Reveal><Reveal delay={.12}><p>We keep the process close, clear and considered — from the flour you bring to the sevai you carry home.</p><a href="#process" className="circle-arrow" data-testid="why-process-link"><ArrowDownRight /></a></Reveal></div><div className="bento"><Reveal className="bento-item bento-large"><img src={images.factory} alt="Clean commercial food processing environment" loading="lazy" /><div><span>01 / Machinery</span><h3>Commercial-grade<br />extrusion, local hands.</h3></div></Reveal><Reveal delay={.1} className="bento-item bento-note"><ShieldCheck size={25} /><span>02 / Hygiene</span><h3>Clean handling is not a claim. It’s the habit.</h3><p>Dust-conscious processing, food-grade components where applicable and careful drying.</p></Reveal><Reveal delay={.2} className="bento-item bento-number"><span>03 / Accuracy</span><strong>1.5<small>HP</small></strong><p>Commercial machinery, paired with transparent digital weighing.</p></Reveal><Reveal delay={.3} className="bento-item bento-flour"><img src={images.flour} alt="Wheat flour ready for processing" loading="lazy" /><span>04 / Ingredient honesty</span></Reveal></div></section>

      <section className="section process-section" id="process"><Reveal><div className="section-intro left"><p className="kicker">A simple beginning</p><h2>Bring the flour.<br /><em>We’ll handle the rest.</em></h2></div></Reveal><div className="steps">{[["01", "Book your slot", "Message us with your flour quantity, preferred date and service requirement."], ["02", "Bring or choose", "Bring your cleaned flour to the unit or select from ready-made sevai options."], ["03", "Collect fresh", "Pick up your sevai after the agreed processing and drying time."]].map(([num, title, text], i) => <Reveal delay={i * .12} key={num}><div className="step"><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div>{i < 2 && <ArrowUpRight className="step-arrow" size={20} />}</div></Reveal>)}</div></section>

      <section className="booking-section" id="booking"><div className="booking-wrap"><Reveal><div className="booking-copy"><p className="kicker light">Your next batch starts here</p><h2>Let’s make it<br /><em>worth the wait.</em></h2><p>Tell us what you need. We’ll confirm the final pricing, availability and collection details directly on WhatsApp.</p><div className="booking-detail"><Clock3 size={18} /><span>Open daily<br /><strong>8:00 AM — 8:00 PM</strong></span></div><div className="booking-detail"><MapPin size={18} /><span>Serving<br /><strong>Bhadugaon · Timarni · Temagaon</strong></span></div></div></Reveal><Reveal delay={.12}><form className="booking-form" onSubmit={submit} data-testid="booking-form"><div className="form-heading"><span>Booking / enquiry</span><small>01 — 07</small></div><div className="form-grid"><label>Name *<input name="name" value={form.name} onChange={update} required placeholder="Your full name" data-testid="booking-name" /></label><label>Phone / WhatsApp *<input name="phone" value={form.phone} onChange={update} required type="tel" placeholder="10-digit number" data-testid="booking-phone" /></label><label className="wide">Service type *<select name="service" value={form.service} onChange={update} required data-testid="booking-service"><option>Custom Flour Processing</option><option>Buy Wheat Sevai</option><option>Buy Roasted Sevai</option><option>Wholesale Bulk Inquiry</option></select></label><label>Quantity in kg *<input name="quantity" value={form.quantity} onChange={update} required type="number" min="1" placeholder="e.g. 5" data-testid="booking-quantity" /></label><label>Preferred date *<input name="date" value={form.date} onChange={update} required type="date" data-testid="booking-date" /></label><label className="wide">Pickup / delivery<select name="delivery" value={form.delivery} onChange={update} data-testid="booking-delivery"><option>Self-Pickup at Unit</option><option>Local Delivery (subject to availability)</option></select></label><label className="wide">Additional notes<textarea name="notes" value={form.notes} onChange={update} rows="3" placeholder="Flour type, event date, or anything else..." data-testid="booking-notes" /></label></div><div className="quantity-summary"><Weight size={17} /><span data-testid="quantity-summary">{quantityCopy}</span></div>{sent && <div className="form-alert" data-testid="whatsapp-setup-message">Your enquiry is ready — add the verified WhatsApp number to activate direct sending.</div>}<button className="button button-green form-submit" type="submit" data-testid="booking-submit">Send booking via WhatsApp <ArrowUpRight size={17} /></button></form></Reveal></div></section>

      <section className="section trust-section"><Reveal><div className="section-intro"><p className="kicker">Words we’re waiting to earn</p><h2>Local trust, <em>in your words.</em></h2><p>Real customer stories belong here. These clearly marked placeholders will be replaced once genuine feedback is collected.</p></div></Reveal><div className="testimonial-grid">{[["Household customer", "Bhadugaon", "“Sample review placeholder — add a genuine customer experience here.”"], ["Catering customer", "Timarni", "“Sample review placeholder — add a genuine event or bulk-order story here.”"], ["Kirana partner", "Harda district", "“Sample review placeholder — add a genuine retailer experience here.”"]].map(([role, place, quote], i) => <Reveal delay={i * .1} key={role}><article className="testimonial"><div className="stars"><Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /></div><p>{quote}</p><footer><span className="avatar">{i + 1}</span><span><strong>{role}</strong><small>{place} · sample placeholder</small></span></footer></article></Reveal>)}</div></section>

      <section className="section faq-section"><Reveal><div className="section-intro left"><p className="kicker">Good to know</p><h2>Questions, answered<br /><em>without the fine print.</em></h2></div></Reveal><div className="faq-list">{faqs.map(([q, a], i) => <Reveal delay={i * .04} key={q}><div className={`faq ${activeFaq === i ? "active" : ""}`}><button onClick={() => setActiveFaq(activeFaq === i ? null : i)} aria-expanded={activeFaq === i} data-testid={`faq-${i}-toggle`}><span>{q}</span><ChevronDown size={19} /></button><AnimatePresence>{activeFaq === i && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{a}</motion.p>}</AnimatePresence></div></Reveal>)}</div></section>

      <section className="contact-section" id="contact"><Reveal><div><p className="kicker light">Come say namaste</p><h2>Made in Harda.<br /><em>Made for nearby.</em></h2><p className="contact-lead">A local manufacturing unit for households, stores and celebrations across Harda district.</p></div></Reveal><Reveal delay={.1}><div className="contact-card"><div><MapPin size={18} /><span>Address<br /><strong>[Enter village / landmark, near Timarni / Bhadugaon]</strong></span></div><div><Phone size={18} /><span>Phone / WhatsApp<br /><strong>[Add verified business number]</strong></span></div><div><ShieldCheck size={18} /><span>Registration<br /><strong>[Add verified Udyam details]</strong></span></div><span className="button button-light" aria-label="Directions unavailable until map details are added" data-testid="directions-button">Map link coming soon <ArrowUpRight size={16} /></span></div></Reveal></section>
    </main>

    <footer className="footer"><div className="footer-top"><Logo src={logo} /><p>Fresh sevai and custom flour processing from Harda district, Madhya Pradesh.</p><WhatsAppButton>Start a conversation</WhatsAppButton></div><div className="footer-bottom"><span>© 2025 Lakshmi Sevai</span><span>Serving Bhadugaon · Timarni · Temagaon · nearby</span><span className="footer-social"><Instagram size={15} /> Follow the journey</span></div></footer><div className="mobile-actions"><WhatsAppButton>WhatsApp order</WhatsAppButton><a href="#booking" data-testid="mobile-book-slot">Book a slot</a></div>
  </div>;
}

export default App;
