"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X, Code2, Smartphone, Boxes, Cloud, Sparkles, MoveUpRight, CheckCircle2, Mail, Globe2, Layers3 } from "lucide-react";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Web development",
    desc: "High-performing business websites, e-commerce stores and custom web applications built to attract customers and grow your business.",
    tags: ["Business websites", "Web applications", "E-commerce"],
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Mobile applications",
    desc: "Modern Android and iOS applications designed to deliver smooth experiences and solve real business problems.",
    tags: ["Android & iOS", "Flutter", "Custom apps"],
  },
  {
    icon: Boxes,
    number: "03",
    title: "Digital products",
    desc: "Turn your ideas into useful digital products, from startup MVPs and SaaS platforms to business automation systems.",
    tags: ["SaaS platforms", "MVP development", "Automation"],
  },
  {
    icon: Cloud,
    number: "04",
    title: "Cloud & backend",
    desc: "Build a reliable foundation with secure APIs, database integrations and scalable backend infrastructure.",
    tags: ["API development", "Firebase", "Cloud systems"],
  },
];

const projects = [
  {
    type: "WEB APPLICATION",
    name: "Campus Connect",
    desc: "A smarter way to keep students and campus communities connected.",
    cls: "project-blue",
    mark: "CC",
    status: "Concept project",
  },
  {
    type: "E-COMMERCE",
    name: "Forma Store",
    desc: "A clean shopping experience built around products and people.",
    cls: "project-violet",
    mark: "FORMA",
    status: "Concept project",
  },
  {
    type: "MOBILE APP",
    name: "RouteFlow",
    desc: "A delivery and live-tracking experience made simple.",
    cls: "project-cyan",
    mark: "RF",
    status: "Concept project",
  },
];
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Website / Web application", budget: "Not sure yet", message: "" });
  const closeMenu = () => setMenuOpen(false);


  async function submitInquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(false);

    try {
      const response = await fetch("https://formspree.io/f/xwlbbvyd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: form.service,
          budget: form.budget,
          message: form.message,
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({
          name: "",
          email: "",
          service: "Website / Web application",
          budget: "Not sure yet",
          message: "",
        });
      } else {
        alert("Your inquiry could not be sent. Please try again.");
      }
    } catch {
      alert("Connection error. Please try again.");
    }
  }

  return (
    <main>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" aria-label="FAXORA home">
          <Image
            src="/faxora-logo.png"
            alt="FAXORA"
            width={160}
            height={60}
            priority
            className="brand-logo"
          />
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[
            ["Services", "#services"],
            ["Products", "/products"],
            ["Work", "#work"],
            ["About", "#about"],
            ["Contact", "#contact"]
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> INDEPENDENT DIGITAL STUDIO <span className="eyebrow-line" /></div>
          <h1>
            We build digital
            <br />
            <span className="gradient-text">experiences</span>
            <br />
            that move you forward.
          </h1>

          <p className="hero-lead">
            Websites, mobile apps and custom software designed to help your business grow.
          </p>

          <div className="hero-services">
            <span>WEB DEVELOPMENT</span>
            <span>MOBILE APPS</span>
            <span>CUSTOM SOFTWARE</span>
          </div>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Let&apos;s talk <ArrowUpRight size={17} /></a><a className="text-link" href="#work">Explore our work <span>↓</span></a></div>
          <div className="hero-note"><span className="note-line" /> Thoughtful design. Useful technology. Real progress.</div>
        </div>
        <div className="hero-art" aria-label="Abstract FAXORA digital design illustration">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="art-glow" />

          <div className="art-core">
            <Image
              src="/faxora-logo.png"
              alt="FAXORA logo"
              width={240}
              height={180}
              priority
              className="hero-brand-logo"
              style={{ height: "auto" }}
            />
          </div>
          <div className="float-card card-top"><Sparkles size={15} /><span>Ideas, engineered.</span></div>
          <div className="float-card card-bottom"><span className="live-dot" /> <span>Building what&apos;s next</span></div>
          <div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✳</div>
        </div>
        <div className="hero-bottom"><span>BASED IN BANGLADESH · WORKING WORLDWIDE</span><span>SCROLL TO EXPLORE <span className="scroll-arrow">↓</span></span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker">01 / WHO WE ARE</div>
        <div className="intro-content"><h2>Good technology<br />should <span className="muted-gradient">move you forward.</span></h2><div className="intro-text"><p>FAXORA is an independent software studio focused on building digital products with purpose. We bring design, development and problem-solving together to make technology feel simple and work beautifully.</p><a href="#contact" className="under-link">A little about what we do <ArrowUpRight size={15} /></a></div></div>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-heading"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Digital solutions,<br /><span className="muted-gradient">built around you.</span></h2></div><p>From a first launch to the next stage of growth, we create the tools and experiences that get you there.</p></div>
        <div className="service-grid">{services.map((s) => { const Icon = s.icon; return <article className="service-card" key={s.number}><div className="service-top"><span>{s.number} — SERVICE</span><Icon size={22} /></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-list">{s.tags.map(t => <span key={t}>{t}</span>)}</div></article> })}</div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>
          Ideas brought<br />
          <span className="muted-gradient">to life.</span>
        </h2></div><p>
            Explore our creative direction through selected concept projects.
            Each one demonstrates how we approach design, technology and
            meaningful digital experiences.
          </p></div>

        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.name}>
              <div className={`project-visual ${p.cls}`}>
                {p.name === "Campus Connect" ? (
                  <div className="campus-dashboard">
                    <aside className="campus-sidebar">
                      <div className="campus-logo">CC</div>
                      <span className="campus-side-label">CAMPUS</span>
                      <span className="campus-nav active">Overview</span>
                      <span className="campus-nav">My Courses</span>
                      <span className="campus-nav">Schedule</span>
                      <span className="campus-nav">Messages</span>
                    </aside>

                    <div className="campus-main">
                      <div className="campus-topbar">
                        <span>Student Dashboard</span>
                        <span className="campus-avatar">JD</span>
                      </div>

                      <div className="campus-welcome">
                        <span>MONDAY, 14 DECEMBER</span>
                        <h4>Welcome back, John!</h4>
                        <p>Here's what's happening on campus.</p>
                      </div>

                      <div className="campus-stats">
                        <div><span>COURSES</span><strong>06</strong></div>
                        <div><span>ATTENDANCE</span><strong>92%</strong></div>
                        <div><span>ASSIGNMENTS</span><strong>04</strong></div>
                      </div>

                      <div className="campus-lower">
                        <div className="campus-panel">
                          <strong>Today's Schedule</strong>
                          <span>09:00 AM · Computer Science</span>
                          <span>11:30 AM · Mathematics</span>
                        </div>
                        <div className="campus-panel campus-deadline">
                          <strong>Upcoming</strong>
                          <span>Project submission</span>
                          <b>Due tomorrow</b>
                        </div>
                      </div>
                    </div>
                  </div>

                ) : p.name === "Forma Store" ? (
                  <div className="forma-store">
                    <div className="forma-header">
                      <strong>FORMA</strong>
                      <span>NEW ARRIVALS</span>
                      <span>COLLECTIONS</span>
                      <span className="forma-cart">BAG (02)</span>
                    </div>

                    <div className="forma-hero">
                      <div>
                        <span>THE NEW COLLECTION</span>
                        <h4>Designed for<br />everyday living.</h4>
                        <p>Discover pieces that make a statement.</p>
                        <b>EXPLORE COLLECTION ↗</b>
                      </div>
                      <div className="forma-feature">
                        <div className="forma-product-shape" />
                        <span>FORMA / OBJECT 01</span>
                      </div>
                    </div>

                    <div className="forma-bottom">
                      <span>CURATED FOR YOU</span>
                      <span>01 — 04</span>
                    </div>
                  </div>

                ) : (
                  <div className="routeflow">
                    <div className="route-header">
                      <strong>ROUTEFLOW</strong>
                      <span>DELIVERY TRACKING</span>
                    </div>

                    <div className="route-map">
                      <div className="route-road road-one" />
                      <div className="route-road road-two" />
                      <div className="route-road road-three" />
                      <div className="route-path" />
                      <div className="route-pin pickup">A</div>
                      <div className="route-pin destination">B</div>
                      <div className="route-rider">●</div>
                      <span className="route-map-label">LIVE LOCATION</span>
                    </div>

                    <div className="route-details">
                      <div>
                        <span>ESTIMATED ARRIVAL</span>
                        <strong>12:45 PM</strong>
                      </div>
                      <span className="route-status">ON THE WAY</span>
                    </div>

                    <div className="route-progress">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>

                    <div className="route-footer">
                      <span>YOUR DELIVERY PARTNER</span>
                      <strong>Alex Morgan · Driver</strong>
                    </div>
                  </div>
                )}



                <span className="project-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              <div className="project-meta">
                <span>{p.type}</span>
                <span className="concept-label">{p.status}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </section>



      <section className="products section-wrap" id="products">
        <div className="section-heading">
          <div>
            <div className="section-kicker">04 / WEBSITE COLLECTION</div>
            <h2>
              Ready-made websites.<br />
              <span className="muted-gradient">Made for your business.</span>
            </h2>
          </div>
          <p>
            Explore our collection of professionally designed websites.
            Choose a design, preview the experience, and let us customize it
            for your business.
          </p>
        </div>

        <div className="product-grid">
          <article className="product-card">

            <div className="maison-showcase">
              <img
                className="maison-showcase-main"
                src="/products/maison/homepage.png"
                alt="Maison restaurant homepage"
              />

              <div className="maison-showcase-side">
                <img
                  src="/products/maison/menu.png"
                  alt="Maison food menu"
                />
                <img
                  src="/products/maison/admin.png"
                  alt="Maison admin dashboard"
                />
              </div>
            </div>

            <span className="product-index">WEBSITE / PRODUCT 01</span>

            <div className="product-symbol symbol-blue">
              <Globe2 size={27} />
            </div>

            <h3>MAISON</h3>

            <p>
              A luxury multi-cuisine restaurant website featuring an elegant
              menu, online ordering, table reservations and an admin dashboard.
            </p>

            <div className="tag-list">
              <span>Restaurant</span>
              <span>Luxury Design</span>
              <span>Admin Dashboard</span>
            </div>

            <span className="product-status">AVAILABLE FOR CUSTOMIZATION</span>

            <div className="product-actions">
              <div className="product-actions">
                <a
                  className="button button-primary"
                  href="/products/maison"
                >
                  View Details <ArrowUpRight size={16} />
                </a>

                <a
                  className="button button-primary"
                  href="https://faxora-maison-demo-1in5-psi.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <ArrowUpRight size={16} />
                </a>
              </div>

              <a className="text-link" href="#contact">
                Get This Website <ArrowUpRight size={15} />
              </a>
            </div>
          </article>

          <article className="product-card">
            <span className="product-index">WEBSITE / PRODUCT 02</span>
            <div className="product-symbol symbol-violet">
              <Smartphone size={27} />
            </div>
            <h3>COMING NEXT</h3>
            <p>
              Another professionally designed website is currently being
              prepared for our collection.
            </p>
            <span className="product-status">IN DEVELOPMENT</span>
          </article>

          <article className="product-card">
            <span className="product-index">WEBSITE / PRODUCT 03</span>
            <div className="product-symbol symbol-cyan">
              <Layers3 size={27} />
            </div>
            <h3>YOUR BUSINESS</h3>
            <p>
              Have a unique business idea? We can design and build a
              custom website around your requirements.
            </p>
            <span className="product-status">CUSTOM PROJECTS</span>
            <a className="text-link" href="#contact">
              Start a project <ArrowUpRight size={15} />
            </a>
          </article>
        </div>
      </section>


      <section className="approach section-wrap"><div className="approach-panel"><div className="section-kicker">05 / HOW WE WORK</div><div className="approach-layout"><h2>Small studio.<br /><span className="gradient-text">Big-picture thinking.</span></h2><div className="approach-copy"><p>We believe great outcomes come from clear communication, considered decisions and a genuine focus on the people using what we build.</p><div className="approach-points"><div><CheckCircle2 size={17} /> Clear, collaborative process</div><div><CheckCircle2 size={17} /> Quality from day one</div><div><CheckCircle2 size={17} /> Built to grow with you</div></div></div></div><div className="approach-decoration">F<span>.</span></div></div></section>

      <section className="contact section-wrap" id="contact">
        <div className="contact-heading"><div className="section-kicker">06 / LET&apos;S BUILD SOMETHING</div><h2>Have an idea?<br /><span className="gradient-text">Let&apos;s make it real.</span></h2><p>Tell us what you&apos;re thinking. Whether it&apos;s a new website, an app or a product idea, we&apos;d love to hear about it.</p><div className="contact-direct"><Mail size={17} /><span>faxora.official@gmail.com</span></div></div>
        <form className="contact-form" onSubmit={submitInquiry}><div className="form-title">Tell us about your project <MoveUpRight size={18} /></div><label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Alex Morgan" /></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label><label>What do you need?<select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}><option>Website / Web application</option><option>Mobile application</option><option>Digital product / SaaS</option><option>Cloud / Backend development</option><option>UI/UX design</option><option>Something else</option></select></label><label>Estimated budget<select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}><option>Not sure yet</option><option>Under ৳10,000</option><option>৳10,000–৳30,000</option><option>৳30,000–৳75,000</option><option>৳75,000+</option><option>$100–$500</option><option>$500–$1,500</option><option>$1,500+</option></select></label><label>Tell us a little more<textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="A little about your idea, goals and timeline..." /></label><button className="button button-primary form-submit" type="submit">Send project inquiry <ArrowUpRight size={17} /></button>{sent && (
          <p className="form-feedback">
            Thank you! Your inquiry has been sent successfully. We'll get back to you soon.
          </p>
        )}</form>
      </section>

      <footer className="footer section-wrap"><div className="footer-top"><a className="brand" href="#home" aria-label="FAXORA home">
        <Image
          src="/faxora-logo.png"
          alt="FAXORA"
          width={160}
          height={60}
          className="brand-logo"
        />
      </a><p>Build. Innovate. Grow.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} FAXORA. All rights reserved.</span><span><Globe2 size={13} /> Bangladesh · Available worldwide</span><span>Independent digital studio</span></div></footer>
      <a
        href="https://wa.me/8801516564185?text=Hi%20FAXORA!%20I'm%20interested%20in%20your%20services."
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with FAXORA on WhatsApp"
      >
        <span className="whatsapp-icon">◉</span>
        <span>Chat with us</span>
      </a>
    </main>
  );
}
