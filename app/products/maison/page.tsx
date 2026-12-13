"use client";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpRight,
    Check,
    ChefHat,
    ShoppingBag,
    CalendarDays,
    LayoutDashboard,
    Smartphone,
    Palette,
} from "lucide-react";

const features = [
    {
        icon: ChefHat,
        title: "Beautiful digital menu",
        description: "Organized food categories, dish photography, descriptions and pricing.",
    },
    {
        icon: ShoppingBag,
        title: "Online ordering",
        description: "Interactive cart and convenient WhatsApp order integration.",
    },
    {
        icon: CalendarDays,
        title: "Table reservations",
        description: "A simple reservation experience for restaurant customers.",
    },
    {
        icon: LayoutDashboard,
        title: "Admin dashboard",
        description: "Manage menu items, prices, descriptions and food images.",
    },
    {
        icon: Smartphone,
        title: "Responsive design",
        description: "A polished experience across desktop, tablet and mobile.",
    },
    {
        icon: Palette,
        title: "Customizable branding",
        description: "Adapt the colors, logo, content and identity to your business.",
    },
];

export default function MaisonProductPage() {
    return (
        <main className="maison-product">
            <nav className="mp-nav">
                <Link href="/" className="mp-brand">FAXORA<span>.</span></Link>
                <Link href="/#products" className="mp-back">
                    <ArrowLeft size={16} /> Back to collection
                </Link>
            </nav>

            <section className="mp-hero">
                <div className="mp-copy">
                    <span className="mp-label">WEBSITE COLLECTION / PRODUCT 01</span>
                    <h1>MAISON<span>.</span></h1>
                    <p className="mp-subtitle">A restaurant experience, beautifully designed.</p>
                    <p className="mp-description">
                        A luxury multi-cuisine restaurant website built to showcase your
                        food, welcome customers and make ordering easier.
                    </p>

                    <div className="mp-actions">
                        <a href="http://localhost:5173" target="_blank" rel="noreferrer" className="mp-primary">
                            Explore live demo <ArrowUpRight size={17} />
                        </a>
                        <Link href="/#contact" className="mp-secondary">
                            Get this website
                        </Link>
                    </div>

                    <span className="mp-availability">AVAILABLE FOR CUSTOMIZATION</span>
                </div>

                <div className="mp-preview">
                    <div className="mp-preview-top">
                        <span>MAISON / WEBSITE PREVIEW</span>
                        <span>01 — 01</span>
                    </div>
                    <div className="mp-preview-image">
                        <div className="mp-preview-overlay">
                            <span>THE ART OF DINING</span>
                            <strong>Good food.<br />Beautifully lived.</strong>
                            <small>AN INTIMATE CELEBRATION OF FLAVOUR</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mp-gallery">
                <div className="mp-gallery-heading">
                    <span className="mp-label">A CLOSER LOOK AT MAISON</span>
                    <h2>Designed beautifully.<br />Built for business.</h2>
                    <p>Explore the real experience behind the Maison restaurant website.</p>
                </div>

                <div className="mp-gallery-grid">
                    <article className="mp-gallery-card mp-gallery-wide">
                        <img
                            src="/products/maison/homepage.png"
                            alt="Maison restaurant homepage"
                        />
                        <div className="mp-gallery-caption">
                            <span>01 / THE EXPERIENCE</span>
                            <h3>Elegant restaurant homepage</h3>
                        </div>
                    </article>

                    <article className="mp-gallery-card">
                        <img
                            src="/products/maison/menu.png"
                            alt="Maison restaurant digital menu"
                        />
                        <div className="mp-gallery-caption">
                            <span>02 / THE MENU</span>
                            <h3>Beautiful digital menu</h3>
                        </div>
                    </article>

                    <article className="mp-gallery-card">
                        <img
                            src="/products/maison/admin.png"
                            alt="Maison restaurant admin dashboard"
                        />
                        <div className="mp-gallery-caption">
                            <span>03 / MANAGEMENT</span>
                            <h3>Restaurant admin dashboard</h3>
                        </div>
                    </article>
                </div>
            </section>

            <section className="mp-section">
                <span className="mp-label">WHAT'S INCLUDED</span>
                <h2>Everything your restaurant needs to stand out.</h2>
                <div className="mp-features">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <article className="mp-feature" key={feature.title}>
                                <Icon size={23} />
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="mp-bottom">
                <span className="mp-label">YOUR BUSINESS. YOUR IDENTITY.</span>
                <h2>Love the design? Let's make it yours.</h2>
                <p>
                    We'll customize the website with your restaurant name, branding,
                    menu, contact details and business requirements.
                </p>
                <Link href="/#contact" className="mp-primary">
                    Request this website <ArrowUpRight size={17} />
                </Link>
            </section>

            <footer className="mp-footer">
                <Link href="/" className="mp-brand">FAXORA<span>.</span></Link>
                <span>Digital experiences, thoughtfully built.</span>
            </footer>

            <style jsx>{`
        .maison-product {
          min-height: 100vh;
          background: #0b0d12;
          color: #eeeae2;
          font-family: Arial, sans-serif;
          padding: 0 7%;
        }
        .mp-nav, .mp-footer {
          min-height: 82px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #262830;
        }
        .mp-brand {
          color: #f5f1e9;
          font-size: 25px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: -1px;
        }
        .mp-brand span, .mp-hero h1 span { color: #c5a477; }
        .mp-back, .mp-secondary {
          color: #c8c5bd;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
        }
        .mp-hero {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 65px;
          align-items: center;
          padding: 105px 0;
        }
        .mp-label {
          color: #c5a477;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
        }
        .mp-hero h1 {
          font-size: clamp(65px, 10vw, 110px);
          letter-spacing: -7px;
          line-height: 1;
          margin: 25px 0 12px;
        }
        .mp-subtitle { font-size: 21px; color: #e8e0d4; }
        .mp-description, .mp-bottom p {
          color: #96969b;
          line-height: 1.9;
          max-width: 490px;
          font-size: 15px;
        }
        .mp-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 25px;
          margin-top: 32px;
        }
        .mp-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 20px;
          background: #c5a477;
          color: #101116;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          border-radius: 3px;
        }
        .mp-availability {
          display: block;
          margin-top: 30px;
          color: #8b9b80;
          font-size: 10px;
          letter-spacing: 1.5px;
        }
        .mp-preview {
          border: 1px solid #34343a;
          padding: 12px;
          background: #14161c;
        }
        .mp-preview-top {
          display: flex;
          justify-content: space-between;
          color: #9b9ba0;
          font-size: 9px;
          letter-spacing: 1px;
          padding: 10px 5px 15px;
        }
        .mp-preview-image {
          min-height: 410px;
          display: flex;
          align-items: end;
          padding: 30px;
          background:
            linear-gradient(0deg, rgba(0,0,0,.85), transparent 75%),
            url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85") center/cover;
        }
        .mp-preview-overlay span, .mp-preview-overlay small {
          color: #e4cba7;
          letter-spacing: 2px;
          font-size: 9px;
        }
        .mp-preview-overlay strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 42px;
          line-height: 1.1;
          font-weight: 400;
          margin: 13px 0;
        }
        .mp-section { padding: 75px 0 95px; border-top: 1px solid #262830; }
        .mp-section h2, .mp-bottom h2 {
          font-size: clamp(30px, 5vw, 48px);
          letter-spacing: -1.5px;
          max-width: 650px;
          line-height: 1.15;
          margin: 18px 0 40px;
        }
        .mp-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
        }
        .mp-feature {
          border: 1px solid #292b33;
          padding: 27px;
          background: #111319;
        }
        .mp-feature :global(svg) { color: #c5a477; }
        .mp-feature h3 { font-size: 17px; margin: 20px 0 10px; }
        .mp-feature p { color: #96969b; font-size: 13px; line-height: 1.8; }
        .mp-bottom {
          padding: 75px 35px;
          background: #15171e;
          text-align: center;
          margin-bottom: 60px;
        }
        .mp-bottom h2 { margin: 18px auto; }
        .mp-bottom p { margin: 0 auto 25px; }
        .mp-footer {
          border-top: 1px solid #262830;
          border-bottom: 0;
          color: #85858c;
          font-size: 12px;
        }

        .mp-gallery {
          padding: 80px 0 100px;
          border-top: 1px solid #262830;
        }
        .mp-gallery-heading {
          margin-bottom: 40px;
        }
        .mp-gallery-heading h2 {
          font-size: clamp(32px, 5vw, 52px);
          line-height: 1.15;
          letter-spacing: -1.5px;
          margin: 18px 0;
        }
        .mp-gallery-heading p {
          color: #96969b;
          font-size: 14px;
          line-height: 1.8;
        }
        .mp-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }
        .mp-gallery-card {
          background: #14161c;
          border: 1px solid #292b33;
          overflow: hidden;
        }
        .mp-gallery-wide {
          grid-column: 1 / -1;
        }
        .mp-gallery-card img {
          display: block;
          width: 100%;
          height: auto;
          max-height: 650px;
          object-fit: cover;
          object-position: top;
          transition: transform .4s ease;
        }
        .mp-gallery-card:hover img {
          transform: scale(1.015);
        }
        .mp-gallery-caption {
          padding: 20px 22px;
        }
        .mp-gallery-caption span {
          color: #c5a477;
          font-size: 10px;
          letter-spacing: 1.5px;
        }
        .mp-gallery-caption h3 {
          font-size: 17px;
          margin: 10px 0 0;
        }

        @media (max-width: 800px) {
          .mp-hero { grid-template-columns: 1fr; gap: 40px; padding: 70px 0; }
          .mp-features { grid-template-columns: repeat(2, 1fr); }
          .mp-preview-image { min-height: 330px; }
        }
      @media (max-width: 520px) {
    .maison-product { padding: 0 5%; }
    .mp-features { grid-template-columns: 1fr; }
    .mp-nav { min-height: 70px; }
    .mp-back { font-size: 12px; }
    .mp-preview-overlay strong { font-size: 32px; }
    .mp-bottom { padding: 55px 18px; }
    .mp-footer { gap: 15px; }

    .mp-gallery-grid {
        grid-template-columns: 1fr;
    }

    .mp-gallery-wide {
        grid-column: auto;
    }
}
      `}</style>
        </main>
    );
}
