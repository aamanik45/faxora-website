
"use client";

import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";

export default function ProductsPage() {
    return (
        <main className="products-page">
            <nav className="products-nav">
                <Link href="/" className="products-logo">
                    FAXORA<span>.</span>
                </Link>

                <div className="nav-right">
                    <span>WEBSITE COLLECTION</span>
                    <Link href="/">Back to home ↗</Link>
                </div>
            </nav>

            <section className="products-heading">
                <span className="eyebrow">THE FAXORA COLLECTION / 2026</span>

                <h1>
                    Websites made<br />
                    <span>for business.</span>
                </h1>

                <p>
                    Professionally designed website experiences,
                    ready to be customized for your brand.
                </p>

                <div className="product-count">
                    <span>01</span> DESIGN AVAILABLE
                </div>
            </section>

            <section className="collection">
                <div className="collection-top">
                    <span>AVAILABLE WEBSITE DESIGNS</span>
                    <span>01 / 01</span>
                </div>

                <article className="product-card">
                    <div className="product-gallery">
                        <img
                            className="main-image"
                            src="/products/maison/homepage.png"
                            alt="Maison restaurant homepage"
                        />

                        <div className="side-images">
                            <img
                                src="/products/maison/menu.png"
                                alt="Maison digital menu"
                            />

                            <img
                                src="/products/maison/admin.png"
                                alt="Maison admin dashboard"
                            />
                        </div>
                    </div>

                    <div className="product-details">
                        <div className="product-meta">
                            <span>PRODUCT 01 / RESTAURANT</span>
                            <span className="available">AVAILABLE</span>
                        </div>

                        <h2>MAISON<span>.</span></h2>

                        <p>
                            A luxury multi-cuisine restaurant website
                            with an elegant digital menu, online ordering,
                            table reservations and an admin dashboard.
                        </p>

                        <div className="tags">
                            <span>Luxury Design</span>
                            <span>Online Ordering</span>
                            <span>Admin Dashboard</span>
                            <span>Responsive</span>
                        </div>

                        <div className="product-buttons">
                            <Link
                                href="/products/maison"
                                className="product-action"
                            >
                                Explore Maison
                                <ArrowUpRight size={17} />
                            </Link>

                            <a
                                href="https://faxora-maison-demo-1in5-psi.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                className="product-action"
                            >
                                Live Demo
                                <Globe2 size={16} />
                            </a>
                        </div>

                        <span className="custom-note">
                            YOUR BRAND. YOUR MENU. YOUR WEBSITE.
                        </span>
                    </div>
                </article>
            </section>

            <footer className="products-footer">
                <Link href="/" className="products-logo">
                    FAXORA<span>.</span>
                </Link>

                <span>Digital experiences, thoughtfully built.</span>
                <span>© 2026 FAXORA</span>
            </footer>

            <style jsx>{`
                .products-page {
                    min-height: 100vh;
                    background: #0b0d12;
                    color: #eeeae2;
                    font-family: Arial, sans-serif;
                    padding: 0 8%;
                }

                .products-nav {
                    height: 82px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-bottom: 1px solid #292b33;
                }

                .products-logo {
                    color: #f5f1e9;
                    font-size: 25px;
                    font-weight: 800;
                    letter-spacing: -1px;
                    text-decoration: none;
                }

                .products-logo span,
                .product-details h2 span {
                    color: #c5a477;
                }

                .nav-right {
                    display: flex;
                    align-items: center;
                    gap: 30px;
                }

                .nav-right span,
                .nav-right a {
                    font-size: 11px;
                    letter-spacing: 1px;
                    color: #aaa9a5;
                    text-decoration: none;
                }

                .products-heading {
                    padding: 85px 0 65px;
                    border-bottom: 1px solid #292b33;
                }

                .eyebrow,
                .collection-top,
                .product-meta,
                .custom-note {
                    color: #c5a477;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 1.8px;
                }

                .products-heading h1 {
                    font-size: clamp(48px, 7vw, 76px);
                    line-height: 1.08;
                    letter-spacing: -4px;
                    margin: 23px 0 15px;
                }

                .products-heading h1 span {
                    color: #85858d;
                }

                .products-heading p {
                    color: #99999f;
                    font-size: 14px;
                    line-height: 1.8;
                    max-width: 480px;
                }

                .product-count {
                    margin-top: 30px;
                    color: #92929a;
                    font-size: 10px;
                    letter-spacing: 1.5px;
                }

                .product-count span {
                    color: #c5a477;
                    font-size: 17px;
                    margin-right: 9px;
                }

                .collection {
                    padding: 55px 0 90px;
                }

                .collection-top {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 20px;
                    color: #92929a;
                }

                .product-card {
                    background: #12141a;
                    border: 1px solid #292b33;
                }

                .product-gallery {
                    display: grid;
                    grid-template-columns: 1.7fr 1fr;
                    gap: 10px;
                    height: 390px;
                    padding: 12px;
                    background: #171920;
                    overflow: hidden;
                }

                .main-image,
                .side-images img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: top;
                }

                .side-images {
                    display: grid;
                    grid-template-rows: 1fr 1fr;
                    gap: 10px;
                    min-height: 0;
                    overflow: hidden;
                }

                .product-details {
                    padding: 32px;
                }

                .product-meta {
                    display: flex;
                    justify-content: space-between;
                    color: #99999f;
                }

                .product-meta .available {
                    color: #91a983;
                }

                .product-details h2 {
                    font-size: 43px;
                    letter-spacing: -2px;
                    margin: 18px 0 8px;
                }

                .product-details > p {
                    color: #99999f;
                    font-size: 14px;
                    line-height: 1.9;
                    max-width: 620px;
                }

                .tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 9px;
                    margin: 23px 0 28px;
                }

                .tags span {
                    padding: 9px 12px;
                    border: 1px solid #30313a;
                    color: #bdbbc0;
                    font-size: 11px;
                }

                /* PRODUCT BUTTONS */

                .product-buttons {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 12px;
                    width: 100%;
                }

                .product-buttons :global(.product-action) {
                    width: 100% !important;
                    min-width: 0;
                    min-height: 50px;
                    padding: 0 19px;
                    box-sizing: border-box;
                    display: flex !important;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    border: 1px solid #454650;
                    background: transparent;
                    color: #eeeae2;
                    text-decoration: none;
                    font-size: 12px;
                    font-weight: 700;
                    line-height: 1;
                    transition: all 0.25s ease;
                }

                .product-buttons :global(.product-action:hover) {
                    border-color: #c5a477;
                    color: #c5a477;
                    background: rgba(197, 164, 119, 0.06);
                }

                .custom-note {
                    display: block;
                    margin-top: 25px;
                    color: #8b9b80;
                    font-size: 9px;
                }

                .products-footer {
                    min-height: 85px;
                    border-top: 1px solid #292b33;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                    color: #85858c;
                    font-size: 11px;
                }

                @media (max-width: 650px) {
                    .products-page {
                        padding: 0 5%;
                    }

                    .products-nav {
                        height: 70px;
                    }

                    .nav-right {
                        gap: 12px;
                    }

                    .nav-right span {
                        display: none;
                    }

                    .nav-right a {
                        font-size: 11px;
                    }

                    .products-heading {
                        padding: 65px 0 50px;
                    }

                    .products-heading h1 {
                        letter-spacing: -2px;
                    }

                    .product-gallery {
                        grid-template-columns: 1fr;
                        height: auto;
                    }

                    .main-image {
                        height: 230px;
                    }

                    .side-images {
                        grid-template-columns: 1fr 1fr;
                        grid-template-rows: 110px;
                    }

                    .product-details {
                        padding: 22px;
                    }

                    .product-details h2 {
                        font-size: 36px;
                    }

                    .product-buttons {
                        grid-template-columns: 1fr;
                    }

                    .products-footer {
                        flex-wrap: wrap;
                        padding: 20px 0;
                    }
                }
            `}</style>
        </main>
    );
}
