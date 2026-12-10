"use client";

import type {
  HomeContent,
  ParagraphsContent,
} from "@/constants/site-content";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export const HOME_CSS = `
        .client-content{
          --teal:#347582;--teal-deep:#1F4750;--mint:#DCF2ED;--mint-soft:#EAF7F2;--peach:#FFDFCF;--coral:#E68D70;--ink:#1F4750;--ink-soft:#4B7078;--line:rgba(52,117,130,0.2);--line-dark:rgba(220,242,237,0.18);
          font-family:var(--font-sans);font-weight:300;color:var(--ink);-webkit-font-smoothing:antialiased;background:var(--mint);
        }
        .client-content .wrap{padding:0 20px}
        .client-content section{position:relative}
        .client-content .reveal{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
        .client-content .reveal.in{opacity:1;transform:translateY(0)}
        .client-content .hero{background:var(--teal-deep);color:var(--mint);overflow:hidden}
        .client-content .hero .wrap{padding:34px 20px 30px 20px}
        .client-content .hero-eyebrow{font-family:var(--font-sans);font-size:12.5px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--coral);margin-bottom:14px}
        .client-content .hero h1{font-family:var(--font-serif);font-weight:400;font-size:34px;line-height:1.14;letter-spacing:-0.01em}
        .client-content .hero h1 em{font-style:italic;font-weight:400;color:var(--peach)}
        .client-content .hero p.lead{margin-top:14px;font-size:15px;line-height:1.6;color:rgba(220,242,237,0.8)}
        .client-content .hero-ctas{margin-top:20px;display:flex;gap:10px;flex-wrap:wrap}
        .client-content .btn-primary{background:var(--coral);color:var(--teal-deep);padding:12px 20px;border-radius:999px;font-family:var(--font-sans);font-weight:700;font-size:14.5px;display:inline-block;border:none}
        .client-content .btn-ghost{border:1px solid var(--line-dark);color:var(--mint);padding:12px 20px;border-radius:999px;font-family:var(--font-sans);font-weight:700;font-size:14.5px;display:inline-block}
        .client-content .section-head{text-align:center;margin:0 auto 28px auto}
        .client-content .section-head .eyebrow{font-family:var(--font-sans);font-size:12.5px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--coral);margin-bottom:10px}
        .client-content .section-head h2{font-family:var(--font-serif);font-weight:400;font-size:27px;line-height:1.2;color:var(--ink)}
        .client-content .section-head p{margin-top:10px;font-size:14px;color:var(--ink-soft);line-height:1.55}
        .client-content .classes{padding:44px 0;background:var(--mint-soft)}
        .client-content .class-grid{display:grid;grid-template-columns:1fr;gap:12px}
        .client-content .class-card{background:var(--mint);border:1px solid var(--line);border-radius:16px;padding:20px 18px;display:flex;gap:14px;align-items:flex-start}
        .client-content .class-card .icon{width:22px;height:22px;flex:0 0 auto;margin-top:2px}
        .client-content .class-card h3{font-family:var(--font-serif);font-size:18.5px;font-weight:400;margin-bottom:4px;color:var(--teal)}
        .client-content .class-card p{font-size:13.5px;line-height:1.5;color:var(--ink-soft)}
        .client-content .tag{display:inline-block;margin-top:8px;font-family:var(--font-sans);font-size:11.5px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--teal);background:rgba(52,117,130,0.12);padding:4px 10px;border-radius:999px}
        .client-content .class-card.more{display:block;background:var(--teal);color:var(--mint)}
        .client-content .class-card.more h3{color:var(--mint)}
        .client-content .class-card.more p{color:rgba(220,242,237,0.8);margin-bottom:10px}
        .client-content .class-card.more a{font-family:var(--font-sans);font-weight:700;font-size:13.5px;color:var(--peach);border-bottom:1px solid var(--peach);padding-bottom:2px}
        .client-content .classes-footnote{margin:24px auto 0 auto;text-align:center;font-size:13.5px;color:var(--ink-soft);line-height:1.55}
        .client-content .classes-footnote strong{color:var(--teal)}
        .client-content .classes-footnote a{color:var(--coral);font-weight:700;border-bottom:1px solid var(--coral)}
        .client-content .workshops{background:var(--teal);color:var(--mint);padding:40px 0}
        .client-content .workshops .eyebrow{font-family:var(--font-sans);font-size:12.5px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--peach);margin-bottom:10px}
        .client-content .workshops h2{font-family:var(--font-serif);font-weight:400;font-size:22px;line-height:1.25;margin-bottom:10px}
        .client-content .workshops p{font-size:13.5px;color:rgba(220,242,237,0.85);line-height:1.55;margin-bottom:18px}
        .client-content .training{background:var(--peach);padding:44px 0}
        .client-content .training .eyebrow{font-family:var(--font-sans);font-size:12.5px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--coral);margin-bottom:10px}
        .client-content .training .training-h2{font-family:var(--font-serif);font-weight:400;font-size:25px;line-height:1.2;color:var(--teal-deep);margin-bottom:12px}
        .client-content .training .training-p{font-size:14px;line-height:1.6;color:var(--ink-soft);margin-bottom:16px}
        .client-content .training .partner-line{display:flex;align-items:center;gap:8px;font-family:var(--font-sans);font-size:12.5px;font-weight:600;color:var(--teal-deep);margin-bottom:22px}
        .client-content .training .partner-line .dot{width:5px;height:5px;border-radius:50%;background:var(--coral)}
        .client-content .training-card{background:var(--mint-soft);border-radius:16px;padding:22px 20px;border:1px solid rgba(31,71,80,0.1)}
        .client-content .training-card .k{font-family:var(--font-sans);font-size:11.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--coral);margin-bottom:8px}
        .client-content .training-card .v{font-family:var(--font-serif);font-size:19px;color:var(--teal);margin-bottom:12px}
        .client-content .training-card p{font-size:13px;color:var(--ink-soft);line-height:1.55;margin-bottom:16px}
        .client-content .locations{padding:44px 0}
        .client-content .loc-grid{display:grid;grid-template-columns:1fr;gap:14px}
        .client-content .loc-card{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--mint-soft)}
        .client-content .loc-photo{height:120px;background:linear-gradient(135deg,var(--teal),var(--coral));position:relative}
        .client-content .loc-photo .loc-name{position:absolute;bottom:14px;left:18px;font-family:var(--font-serif);font-style:italic;font-size:20px;color:var(--mint)}
        .client-content .loc-body{padding:18px}
        .client-content .loc-body .addr{font-size:12.5px;color:var(--ink-soft);line-height:1.55;margin-bottom:6px}
        .client-content .loc-body .note{font-size:12px;color:var(--coral);font-weight:700;font-family:var(--font-sans);margin-bottom:10px}
        .client-content .loc-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px}
        .client-content .loc-actions a{font-family:var(--font-sans);font-size:12.5px;font-weight:700;color:var(--teal);border-bottom:1px solid var(--teal);padding-bottom:2px}
        .client-content .pricing{background:var(--mint-soft);padding:44px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
        .client-content .price-table{background:var(--mint);border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-bottom:16px}
        .client-content .price-row{display:flex;flex-direction:column;gap:3px;padding:14px 18px;border-bottom:1px solid var(--line)}
        .client-content .price-row:last-child{border-bottom:none}
        .client-content .price-row .top-line{display:flex;justify-content:space-between;align-items:baseline}
        .client-content .price-row .name{font-family:var(--font-serif);font-size:15px;color:var(--ink)}
        .client-content .price-row .price{font-family:var(--font-serif);font-size:15px;color:var(--teal);font-weight:500}
        .client-content .price-row .meta{font-size:11.5px;color:var(--ink-soft)}
        .client-content .price-note{font-size:12px;color:var(--ink-soft);line-height:1.6;padding:12px 18px 4px 18px}
        .client-content .price-note strong{color:var(--teal)}
        .client-content .highlight-grid{display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:16px}
        .client-content .price-highlight{background:var(--teal-deep);color:var(--mint);border-radius:16px;padding:22px 20px}
        .client-content .price-highlight .h-eyebrow{font-family:var(--font-sans);font-size:11.5px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--peach);margin-bottom:8px}
        .client-content .price-highlight h3{font-family:var(--font-serif);font-size:19px;font-weight:400;margin-bottom:12px}
        .client-content .price-highlight ul{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
        .client-content .price-highlight li{font-size:12.5px;color:rgba(220,242,237,0.85);padding-left:14px;position:relative}
        .client-content .price-highlight li::before{content:"—";position:absolute;left:0;color:var(--coral)}
        .client-content .price-highlight .packages{display:flex;flex-direction:column;gap:8px}
        .client-content .price-highlight .pkg{background:rgba(220,242,237,0.08);border:1px solid rgba(220,242,237,0.2);border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center}
        .client-content .price-highlight .pkg .label{font-family:var(--font-sans);font-size:13px;font-weight:600}
        .client-content .price-highlight .pkg .amt{font-family:var(--font-serif);font-size:16px;color:var(--peach)}
        .client-content .price-highlight .fine{margin-top:8px;font-size:11px;color:rgba(220,242,237,0.6)}
        .client-content .terms-btn{background:transparent;border:1px solid var(--teal);color:var(--teal);padding:10px 22px;border-radius:999px;font-family:var(--font-sans);font-weight:700;font-size:13.5px;cursor:pointer;display:inline-block}
        .client-content details.terms-details{margin-top:16px}
        .client-content details.terms-details summary{list-style:none}
        .client-content details.terms-details summary::-webkit-details-marker{display:none}
        .client-content .terms-panel{margin:14px 0 0 0;text-align:left;background:var(--mint);border:1px solid var(--line);border-radius:12px;padding:18px 20px;font-size:12.5px;color:var(--ink-soft);line-height:1.7}
        .client-content .terms-panel li{padding-left:14px;position:relative}
        .client-content .terms-panel li::before{content:"•";position:absolute;left:0;color:var(--coral)}
        .client-content .terms-panel .full-link{display:inline-block;margin-top:12px;font-weight:700;color:var(--coral);border-bottom:1px solid var(--coral)}
        .client-content .shop{padding:44px 0}
        .client-content .shop .eyebrow{font-family:var(--font-sans);font-size:12.5px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--coral);margin-bottom:10px}
        .client-content .shop h2{font-family:var(--font-serif);font-weight:400;font-size:24px;color:var(--ink);line-height:1.2;margin-bottom:10px}
        .client-content .shop p{font-size:14px;line-height:1.6;color:var(--ink-soft);margin-bottom:18px}
        .client-content .shop-visual{height:160px;border-radius:16px;background:linear-gradient(135deg,var(--peach),var(--mint-soft));border:1px solid var(--line);overflow:hidden;margin-bottom:18px}
        .client-content .shop-visual img{width:100%;height:100%;object-fit:cover}
      `;

const PREVIEW_CSS = `${HOME_CSS}\n.client-content.preview .reveal{opacity:1;transform:none;transition:none}\n.client-content.preview a{pointer-events:none;cursor:default}`;

const SECTION_ANCHOR: Record<string, string> = {
  hero: "home",
  classes: "classes",
  workshops: "workshops",
  training: "training",
  locations: "locations",
  pricing: "pricing",
  shop: "shop",
};

export function HomeHeroSection({ content }: { content: HomeContent["hero"] }) {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="hero-eyebrow">{content.eyebrow}</div>
        <h1>
          {content.title} <em>{content.titleEmphasis}</em>
        </h1>
        <p className="lead">{content.lead}</p>
        <div className="hero-ctas">
          <SiteLink href={content.primaryCta.href} className="btn-primary">
            {content.primaryCta.label}
          </SiteLink>
          <SiteLink
            href={content.locationsCta.href}
            className="btn-ghost"
            style={{ background: "var(--peach)", color: "var(--teal-deep)", borderColor: "var(--peach)" }}
          >
            {content.locationsCta.label}
          </SiteLink>
          <SiteLink
            href={content.pricingCta.href}
            className="btn-ghost"
            style={{ background: "var(--peach)", color: "var(--teal-deep)", borderColor: "var(--peach)" }}
          >
            {content.pricingCta.label}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function HomeClassesSection({
  content,
}: {
  content: HomeContent["classes"];
}) {
  return (
    <section className="classes reveal" id="classes">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{content.eyebrow}</div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
        <div className="class-grid">
          {content.items.map((item, index) => (
            <div key={`${item.title}-${index}`} className="class-card">
              <svg className="icon" viewBox="0 0 26 26" fill="none">
                <circle cx="13" cy="13" r="10" stroke="#347582" strokeWidth="1.4" />
                <circle cx="13" cy="13" r="4" fill="#E68D70" />
              </svg>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.tag && <span className="tag">{item.tag}</span>}
              </div>
            </div>
          ))}
          <div className="class-card more">
            <h3>{content.more.title}</h3>
            <p>{content.more.description}</p>
            <SiteLink href={content.more.linkHref}>{content.more.linkLabel}</SiteLink>
          </div>
        </div>
        <p className="classes-footnote">
          {content.footnote.before}{" "}
          <strong>{content.footnote.strong}</strong>{" "}
          {content.footnote.after}{" "}
          <SiteLink href={content.footnote.linkHref}>{content.footnote.linkLabel}</SiteLink>
          {content.footnote.tail}
        </p>
      </div>
    </section>
  );
}

export function HomeWorkshopsSection({
  content,
}: {
  content: HomeContent["workshops"];
}) {
  return (
    <section className="workshops reveal" id="workshops">
      <div className="wrap">
        <div className="eyebrow">{content.eyebrow}</div>
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <SiteLink
          href={content.cta.href}
          className="btn-primary"
          style={{ background: "#FFDFCF", color: "#1F4750" }}
        >
          {content.cta.label}
        </SiteLink>
      </div>
    </section>
  );
}

export function HomeTrainingSection({
  content,
}: {
  content: HomeContent["training"];
}) {
  return (
    <section className="training reveal" id="training">
      <div className="wrap">
        <div className="eyebrow">{content.eyebrow}</div>
        <h2 className="training-h2">{content.title}</h2>
        <p className="training-p">{content.body}</p>
        <div className="partner-line">
          <span className="dot" /> {content.partner}
        </div>
        <div className="training-card">
          <div className="k">{content.card.kicker}</div>
          <div className="v">{content.card.value}</div>
          <p>{content.card.body}</p>
          <SiteLink
            href={content.card.cta.href}
            className="btn-primary"
            style={{ background: "#347582", color: "#DCF2ED" }}
          >
            {content.card.cta.label}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function HomeLocationsSection({
  content,
}: {
  content: HomeContent["locations"];
}) {
  return (
    <section className="locations reveal" id="locations">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{content.eyebrow}</div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
        <div className="loc-grid">
          {content.items.map((location) => (
            <div key={location.name} className="loc-card">
              <div className="loc-photo" style={{ overflow: "hidden" }}>
                <Image
                  src={location.image}
                  alt={`${location.name} studio`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectFit: "cover" }}
                />
                <div
                  aria-hidden
                  style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(31,71,80,0.55), rgba(31,71,80,0.05))" }}
                />
                <div className="loc-name" style={{ zIndex: 1 }}>
                  {location.name}
                </div>
              </div>
              <div className="loc-body">
                <div className="addr">{location.address}</div>
                {location.note && <div className="note">{location.note}</div>}
                <div className="loc-actions">
                  <SiteLink href={location.mapsUrl}>{location.mapsLabel}</SiteLink>
                  <SiteLink href={location.whatsappUrl}>{location.whatsappLabel}</SiteLink>
                  <SiteLink href={location.instagramUrl}>{location.instagramLabel}</SiteLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePricingSection({
  content,
  terms,
}: {
  content: HomeContent["pricing"];
  terms: ParagraphsContent;
}) {
  return (
    <section className="pricing reveal" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{content.eyebrow}</div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
        <div className="price-table">
          {content.rows.map((row) => (
            <div key={row.name} className="price-row">
              <div className="top-line">
                <span className="name">{row.name}</span>
                <span className="price">{row.price}</span>
              </div>
              <div className="meta">{row.meta}</div>
            </div>
          ))}
          <div className="price-note">{renderBold(content.note)}</div>
        </div>
        <div className="highlight-grid">
          {content.highlights.map((highlight, index) => (
            <div key={`${highlight.title}-${index}`} className="price-highlight">
              <div className="h-eyebrow">{highlight.eyebrow}</div>
              <h3>{highlight.title}</h3>
              {highlight.bullets.length > 0 && (
                <ul>
                  {highlight.bullets.map((bullet, bulletIndex) => (
                    <li key={`${bullet}-${bulletIndex}`}>{bullet}</li>
                  ))}
                </ul>
              )}
              <div className="packages">
                {highlight.packages.map((pkg, pkgIndex) => (
                  <div key={`${pkg.label}-${pkgIndex}`} className="pkg">
                    <span className="label">{pkg.label}</span>
                    <span className="amt">{pkg.amount}</span>
                  </div>
                ))}
              </div>
              <div className="fine">{highlight.fine}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <details className="terms-details">
            <summary>
              <span className="terms-btn">{content.termsLabel}</span>
            </summary>
            <div className="terms-panel">
              <ol>
                {terms.paragraphs.map((paragraph, index) => (
                  <li key={index}>{paragraph}</li>
                ))}
              </ol>

              <Link className="full-link" href="/terms-and-conditions">
                {content.termsLinkLabel}
              </Link>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

export function HomeShopSection({ content }: { content: HomeContent["shop"] }) {
  return (
    <section className="shop reveal" id="shop">
      <div className="wrap">
        <div className="eyebrow">{content.eyebrow}</div>
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <div className="shop-visual">
          <Image src={content.image} alt={content.imageAlt} height={160} width={200} />
        </div>
        <div className="hero-ctas" style={{ justifyContent: "flex-start" }}>
          <SiteLink
            href={content.onlineCta.href}
            className="btn-primary"
            style={{ background: "#347582", color: "#DCF2ED" }}
          >
            {content.onlineCta.label}
          </SiteLink>
          <SiteLink
            href={content.instagramCta.href}
            className="btn-ghost"
            style={{ borderColor: "rgba(31,71,80,0.3)", color: "#1F4750" }}
          >
            {content.instagramCta.label}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function HomePagePreview({
  content,
  packageTerms,
  activeSection,
}: {
  content: HomeContent;
  packageTerms: ParagraphsContent;
  activeSection?: string | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeSection) return;
    const anchor = SECTION_ANCHOR[activeSection];
    if (!anchor) return;
    const target = containerRef.current?.querySelector(`#${anchor}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeSection]);

  return (
    <>
      <style>{PREVIEW_CSS}</style>
      <div ref={containerRef} className="client-content preview">
        <HomeHeroSection content={content.hero} />
        <HomeClassesSection content={content.classes} />
        <HomeWorkshopsSection content={content.workshops} />
        <HomeTrainingSection content={content.training} />
        <HomeLocationsSection content={content.locations} />
        <HomePricingSection content={content.pricing} terms={packageTerms} />
        <HomeShopSection content={content.shop} />
      </div>
    </>
  );
}

export function HomeSectionPreview({
  section,
  content,
  packageTerms,
}: {
  section: string;
  content: unknown;
  packageTerms: ParagraphsContent;
}) {
  let preview: ReactNode = null;

  switch (section) {
    case "hero":
      preview = <HomeHeroSection content={content as HomeContent["hero"]} />;
      break;
    case "classes":
      preview = <HomeClassesSection content={content as HomeContent["classes"]} />;
      break;
    case "workshops":
      preview = <HomeWorkshopsSection content={content as HomeContent["workshops"]} />;
      break;
    case "training":
      preview = <HomeTrainingSection content={content as HomeContent["training"]} />;
      break;
    case "locations":
      preview = <HomeLocationsSection content={content as HomeContent["locations"]} />;
      break;
    case "pricing":
      preview = (
        <HomePricingSection
          content={content as HomeContent["pricing"]}
          terms={packageTerms}
        />
      );
      break;
    case "shop":
      preview = <HomeShopSection content={content as HomeContent["shop"]} />;
      break;
  }

  if (!preview) return null;

  return (
    <div className="max-h-[520px] overflow-y-auto rounded-xl border border-brand-100">
      <style>{PREVIEW_CSS}</style>
      <div className="client-content preview">{preview}</div>
    </div>
  );
}

function renderBold(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

function SiteLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}
