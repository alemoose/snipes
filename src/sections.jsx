import { useState, useEffect, useRef, Fragment } from "react";
import { Icon } from "./icons";

const PHONE = "(205) 553-7586";
const PHONE_HREF = "tel:+12055537586";

function Reveal({ children, delay = 0, as: As = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <As ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} {...rest}>
      {children}
    </As>
  );
}

export function Header({ active }) {
  const [pastHero, setPastHero] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("home");
      if (!hero) {
        setPastHero(window.scrollY > 8);
        return;
      }
      setPastHero(hero.getBoundingClientRect().bottom <= 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <header className={`header ${pastHero ? "solid" : ""}`}>
        <div className="wrap header-inner">
          <a href="#home" className="brand">
            <div>
              <img
                src="/assets/snipes-logo-text.png"
                alt="Snipes Plumbing"
                className="brand-wordmark"
              />
            </div>
          </a>

          <nav className="nav-main" aria-label="Main">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={active === l.href ? "active" : ""}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header-cta">
            <a href={PHONE_HREF} className="phone-pill" aria-label={`Call ${PHONE}`}>
              <Icon.Phone size={15} />
              <span className="label-long">Call</span>
              <span className="phone-num">{PHONE}</span>
            </a>
            <button className="menu-toggle" onClick={() => setDrawer(true)} aria-label="Open menu">
              <Icon.Menu />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${drawer ? "open" : ""}`} onClick={() => setDrawer(false)}>
        <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
          <button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close menu">
            <Icon.Close />
          </button>
          <nav className="drawer-links" aria-label="Mobile menu">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setDrawer(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="drawer-actions">
            <a href={PHONE_HREF} className="btn btn-red">
              <Icon.Phone size={15} /> <span className="phone-num">{PHONE}</span>
            </a>
            <a href="#contact" className="btn btn-ghost" onClick={() => setDrawer(false)}>
              Request a quote
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Hero({ headline = "default" }) {
  const headlines = {
    default: (
      <>
        Plumbing <span className="red">done right</span>, by neighbors{" "}
        <span className="maroon">you can call.</span>
      </>
    ),
    trusted: (
      <>
        The <span className="red">trusted local</span> plumbing crew since{" "}
        <span className="maroon">2006.</span>
      </>
    ),
    call: (
      <>
        Got a plumbing problem? <span className="red">Give us a call</span>{" "}
        <span className="maroon">today.</span>
      </>
    ),
  };
  const subs = {
    default:
      "Family-run plumbing and mechanical work for Tuscaloosa County homes and businesses. Give us a call.",
    trusted:
      "Family-run, locally owned, and on the road in Tuscaloosa County for nineteen years. Residential and commercial plumbing, gas, and mechanical piping.",
    call:
      "Drain trouble, no hot water, a line that won't stop running. Whatever it is, the fastest way to get it fixed is to pick up the phone.",
  };
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <Reveal delay={60}>
          <h1 className="hero-title">{headlines[headline] || headlines.default}</h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="hero-sub">{subs[headline] || subs.default}</p>
        </Reveal>
        <Reveal delay={180}>
          <div className="hero-ctas">
            <a href={PHONE_HREF} className="btn btn-red">
              <Icon.Phone size={15} /> Call <span className="phone-num">{PHONE}</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Request a quote <Icon.Arrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HeroMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {Array.from({ length: 2 }).map((_, i) => (
          <Fragment key={i}>
            <span className="marquee-item">
              Residential &amp; Commercial <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Drain Cleaning <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Sewer Jetting <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Camera Inspections <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Backflow Testing <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Gas &amp; Mechanical Piping <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Emergency Service <span className="dot">●</span>
            </span>
            <span className="marquee-item">
              Tuscaloosa · Cottondale · McCalla <span className="dot">●</span>
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function TrustStrip() {
  const items = [
    { n: "01", v: "Since 2006", d: "Serving Tuscaloosa County for ~19 years." },
    { n: "02", v: "Locally owned", d: "Family-run out of Cottondale, AL." },
    { n: "03", v: "Emergency calls", d: "Available when a pipe won't wait." },
    { n: "04", v: "Licensed & insured", d: "Real credentials, real accountability." },
  ];
  return (
    <section className="trust tight" aria-label="Why Snipes">
      <div className="wrap">
        <div className="trust-grid">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 60} className="trust-item">
              <div className="n">{it.n}</div>
              <div className="v">{it.v}</div>
              <div className="d">{it.d}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const services = [
    {
      num: "01",
      icon: "Emergency",
      title: "Emergency plumbing",
      desc: "Burst pipe, no hot water, sewage backup. Call the line and someone will work on getting to you.",
      tag: "Quick service",
      emerg: true,
    },
    {
      num: "02",
      icon: "Drain",
      title: "Drain cleaning",
      desc: "Clogged kitchen, bathroom, or main line, cleared and tested before we leave.",
    },
    {
      num: "03",
      icon: "Jet",
      title: "Sewer jetting",
      desc: "High-pressure water cleaning for tough sewer-line blockages and grease buildup.",
    },
    {
      num: "04",
      icon: "Camera",
      title: "Camera inspections",
      desc: "Video pipe inspection to find the actual problem instead of guessing where to dig.",
    },
    {
      num: "05",
      icon: "Backflow",
      title: "Backflow testing",
      desc: "Annual backflow testing and certification, done right and filed where it needs to be filed.",
    },
    {
      num: "06",
      icon: "Gas",
      title: "Gas & mechanical piping",
      desc: "New gas lines, repairs, and mechanical piping for residential and commercial projects.",
    },
  ];
  const ServiceIcon = Icon[services[0].icon];
  return (
    <section
      className="tight"
      id="services"
      style={{ paddingTop: "clamp(80px, 9vw, 128px)", paddingBottom: "clamp(80px, 9vw, 128px)" }}
    >
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">
            What we do <span className="dot">●</span>
          </span>
          <h2>Real plumbing work, written in plain English.</h2>
          <p>
            Residential and commercial. From a slow drain to a new gas line. If it's plumbing or
            mechanical piping, it's on the truck.
          </p>
        </Reveal>

        <div className="services-grid">
          <Reveal className="svc feature" delay={40}>
            <div className="feature-art" aria-hidden="true" />
            <div className="num">Most-called</div>
            <h3>General residential &amp; commercial plumbing repairs.</h3>
            <p>
              Leaks, fixtures, water heaters, repipes. The everyday work that keeps homes and shops
              running. Tell us what's going on and we'll come look.
            </p>
            <div className="svc-row">
              <span className="svc-tag">Tuscaloosa County &amp; surrounding areas</span>
              <a href={PHONE_HREF} className="arrow" aria-label={`Call ${PHONE}`}>
                <Icon.Arrow />
              </a>
            </div>
          </Reveal>

          <Reveal className="svc" delay={80}>
            <div className="num">{services[0].num}</div>
            <div style={{ color: "var(--red)" }}>
              <ServiceIcon size={32} />
            </div>
            <h3>{services[0].title}</h3>
            <p>{services[0].desc}</p>
            <div className="svc-row">
              <span className="svc-tag emerg">● {services[0].tag}</span>
              <a href={PHONE_HREF} className="arrow" aria-label="Call now">
                <Icon.Phone size={14} />
              </a>
            </div>
          </Reveal>

          {services.slice(1).map((s, i) => {
            const SvcIcon = Icon[s.icon];
            return (
              <Reveal key={s.num} className="svc" delay={120 + i * 60}>
                <div className="num">{s.num}</div>
                <div style={{ color: "var(--maroon)" }}>
                  <SvcIcon size={32} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="svc-row">
                  <span className="svc-tag">Residential &amp; commercial</span>
                  <a href="#contact" className="arrow" aria-label="Request a quote">
                    <Icon.Arrow />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <Reveal className="about-copy">
            <span className="eyebrow">
              About Snipes <span className="dot">●</span>
            </span>
            <h2>The crew people call back.</h2>
            <p>
              Snipes Plumbing &amp; Mechanical is a family-run shop based in Cottondale, Alabama.
              We've been doing residential and commercial plumbing in Tuscaloosa County since 2006:
              small crew, real phone number, work we'll stand behind.
            </p>
            <p>
              Most of our work comes from neighbors telling other neighbors. That's how we've grown,
              and it's how we want to keep growing. Give us a call and we'll take care of you.
            </p>

            <div className="about-meta">
              <div>
                <div className="k">In business</div>
                <div className="v">
                  2006 <span className="small">to Today</span>
                </div>
              </div>
              <div>
                <div className="k">Based in</div>
                <div className="v">Cottondale, AL</div>
              </div>
              <div>
                <div className="k">Coverage</div>
                <div className="v">Tuscaloosa Co.</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
              <a href={PHONE_HREF} className="btn btn-maroon">
                <Icon.Phone size={15} /> Call <span className="phone-num">{PHONE}</span>
              </a>
              <a href="#contact" className="btn btn-outline-maroon">
                Request a quote <Icon.Arrow />
              </a>
            </div>
          </Reveal>

          <Reveal className="about-card" delay={120}>
            <img src="/assets/snipes-logo.png" alt="Snipes Plumbing badge" className="logo" />
            <div className="quote">
              "Give us a call today for all your <span className="accent">plumbing needs.</span>"
            </div>
            <div className="sig">
              <span className="bar" />
              The Snipes crew · Cottondale, AL
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServiceArea() {
  const towns = [
    { name: "Cottondale", primary: true },
    { name: "Tuscaloosa", primary: true },
    { name: "McCalla", primary: true },
    { name: "Northport", primary: true },
    { name: "Brookwood", primary: false },
    { name: "Coaling", primary: false },
    { name: "Vance", primary: false },
    { name: "Holt", primary: false },
  ];
  return (
    <section className="area" id="area">
      <div className="wrap">
        <div className="area-grid">
          <Reveal>
            <span className="eyebrow">
              Service area <span className="dot">●</span>
            </span>
            <h2 style={{ marginTop: 14, marginBottom: 14 }}>
              Tuscaloosa County and the towns next door.
            </h2>
            <p style={{ color: "var(--ink-2)", maxWidth: 460 }}>
              We're based in Cottondale and we cover Tuscaloosa, McCalla, and the surrounding area.
              Not sure if you're in range? Call and ask. We usually are.
            </p>
            <div className="area-list">
              {towns.map((t) => (
                <div key={t.name} className={t.primary ? "" : "muted"}>
                  <span className="pin" />
                  {t.name}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="area-map" role="img" aria-label="Coverage map of Tuscaloosa County">
              <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#efece8" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="500" height="400" fill="url(#grid)" />
                <path
                  d="M70,120 L160,90 L260,80 L360,110 L420,170 L430,250 L370,320 L260,340 L160,330 L90,290 L60,210 Z"
                  fill="#f3e7ea"
                  stroke="#5a1a2a"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
                <circle
                  cx="250"
                  cy="210"
                  r="140"
                  fill="rgba(230,35,47,0.06)"
                  stroke="#e6232f"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <g transform="translate(258 200)">
                  <circle r="22" fill="rgba(230,35,47,0.18)" />
                  <circle r="9" fill="#e6232f" />
                  <circle r="3" fill="#fff" />
                </g>
                <text
                  x="276"
                  y="196"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                  fontWeight="700"
                  fill="#5a1a2a"
                  letterSpacing="1"
                >
                  COTTONDALE · HQ
                </text>
                {[
                  { x: 200, y: 200, n: "TUSCALOOSA" },
                  { x: 330, y: 160, n: "BROOKWOOD" },
                  { x: 340, y: 260, n: "VANCE" },
                  { x: 170, y: 280, n: "MCCALLA" },
                  { x: 210, y: 130, n: "NORTHPORT" },
                ].map((t) => (
                  <g key={t.n}>
                    <circle cx={t.x} cy={t.y} r="4.5" fill="#5a1a2a" />
                    <text
                      x={t.x + 10}
                      y={t.y + 3}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      fontWeight="600"
                      fill="#3b3633"
                      letterSpacing="1"
                    >
                      {t.n}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="map-cap">Tuscaloosa County · AL</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const [mobileIndex, setMobileIndex] = useState(1);
  const [isJumping, setIsJumping] = useState(false);
  const reviews = [
    {
      text: "Called at 11AM about a leaking shower faucet. Technician was here by 11:20, problem was fixed by 12. Another plumber had quoted me almost $2k for the same issue. Snipes fixed it for $160.",
      name: "Kara W.",
      initials: "KW",
      meta: "Google review",
    },
    {
      text: "My pipes froze on Christmas Eve. Five other plumbers couldn't help or couldn't come for two days. Snipes made it out a few hours after I called, and the price was fair for a holiday.",
      name: "Taylor A.",
      initials: "TA",
      meta: "Google review",
    },
    {
      text: "They came out quickly, gave me an estimate, and finished within two hours. The final cost matched their estimate. I'll 100% use them next time.",
      name: "David H.",
      initials: "DH",
      meta: "Google review",
    },
  ];
  const mobileSlides = [reviews[reviews.length - 1], ...reviews, reviews[0]];
  const activeReview = (mobileIndex - 1 + reviews.length) % reviews.length;

  const nextReview = () => {
    if (isJumping) return;
    setMobileIndex((i) => i + 1);
  };

  const prevReview = () => {
    if (isJumping) return;
    setMobileIndex((i) => i - 1);
  };

  const onTrackTransitionEnd = () => {
    if (mobileIndex === 0) {
      setIsJumping(true);
      setMobileIndex(reviews.length);
    } else if (mobileIndex === reviews.length + 1) {
      setIsJumping(true);
      setMobileIndex(1);
    }
  };

  useEffect(() => {
    if (!isJumping) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsJumping(false));
    });
    return () => cancelAnimationFrame(id);
  }, [isJumping]);

  return (
    <section className="reviews">
      <div className="wrap">
        <Reveal className="reviews-head">
          <div>
            <span className="eyebrow">
              Reviews <span className="dot">●</span>
            </span>
            <h2 style={{ marginTop: 14 }}>What our customers say.</h2>
            <p style={{ color: "var(--ink-2)", maxWidth: 540, marginTop: 12 }}>
              Real reviews from real neighbors. Pulled straight from Google.
            </p>
          </div>
          <a
            href="https://www.google.com/search?q=Snipes+Plumbing+Cottondale+AL#sv=CAESzQEKuQEStgEKd0FNbjMteVFvbm42UHl6UmdpY0U5Wm5hVlN4ckM5YWhFMkxQTTFvV2tKbWFGTVNqRUoxZ2hMWnllTmtGOGpELWUzYXBIeUF0Q1dteVNta3lCd3hYeVRMbVhfY1FRbmhfUU9ySjN0eDY0MDZwY0ZvN3M4b3p1SU53Ehc5VllYYXBtX0FxU1d3YmtQcWVxendRYxoiQUpLTEZtSVJUU0tfSGJkUWt1RUpZVDBjakE1R2Qza2FMQRIEODA1MRoBMyoAMAA4AUAAGAAgp77_2QpKAhAC"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-maroon"
          >
            <Icon.Star size={14} /> Leave us a Google review
          </a>
        </Reveal>

        <div className="reviews-grid reviews-grid-desktop">
          {reviews.map((r, i) => (
            <Reveal key={`desktop-${r.name}`} className="review" delay={i * 80}>
              <div className="stars" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Icon.Star key={s} />
                ))}
              </div>
              <div className="text">"{r.text}"</div>
              <div className="who">
                <div className="avatar">{r.initials}</div>
                <div>
                  <div className="name">{r.name}</div>
                  <div className="meta">{r.meta}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="reviews-carousel reviews-carousel-mobile" aria-label="Customer reviews carousel">
          <button
            type="button"
            className="reviews-arrow left"
            aria-label="Previous review"
            onClick={prevReview}
          >
            <Icon.Arrow size={18} className="reviews-arrow-icon" />
          </button>

          <div className="reviews-viewport">
            <div
              className="reviews-track"
              style={{
                transform: `translateX(-${mobileIndex * 100}%)`,
                transition: isJumping ? "none" : "transform .35s cubic-bezier(.22, .7, .2, 1)",
              }}
              onTransitionEnd={onTrackTransitionEnd}
              aria-live="polite"
            >
              {mobileSlides.map((r, i) => (
                <Reveal key={`mobile-${r.name}-${i}`} className="review" delay={0}>
                  <div className="stars" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Icon.Star key={s} />
                    ))}
                  </div>
                  <div className="text">"{r.text}"</div>
                  <div className="who">
                    <div className="avatar">{r.initials}</div>
                    <div>
                      <div className="name">{r.name}</div>
                      <div className="meta">{r.meta}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="reviews-arrow right"
            aria-label="Next review"
            onClick={nextReview}
          >
            <Icon.Arrow size={18} className="reviews-arrow-icon" />
          </button>
        </div>

        <div className="reviews-dots" aria-hidden="true">
          {reviews.map((_, i) => (
            <span key={`dot-${i}`} className={i === activeReview ? "active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteForm() {
  const SERVICES = [
    "Emergency",
    "Drain cleaning",
    "Sewer jetting",
    "Camera inspection",
    "Backflow testing",
    "Gas / mechanical piping",
    "General repair",
    "Not sure",
  ];
  const initial = { name: "", phone: "", address: "", service: "", details: "" };
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [ref, setRef] = useState("");

  const set = (k, v) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!data.name.trim()) e.name = "Tell us your name.";
    if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 7)
      e.phone = "We need a real phone number.";
    if (!data.address.trim()) e.address = "Where's the job?";
    if (!data.service) e.service = "Pick what's going on.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setTimeout(() => {
      const r = "SNP-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      setRef(r);
      setStatus("sent");
    }, 900);
  };

  const reset = () => {
    setData(initial);
    setErrors({});
    setStatus("idle");
    setRef("");
  };

  return (
    <section className="quote" id="contact">
      <div className="wrap">
        <div className="quote-grid">
          <Reveal className="sec-head quote-intro">
            <span className="eyebrow">
              Get in touch <span className="dot" style={{ color: "var(--red)" }}>●</span>
            </span>
            <h2>Two ways to reach us. Phone's faster.</h2>
            <p>
              The fastest way is to pick up the phone. If it's easier to type than to talk, fill out
              the form and we'll call you back.
            </p>
          </Reveal>

          <Reveal className="quote-side">
            <div>
              <div className="label">Call us, fastest</div>
              <a href={PHONE_HREF} className="big-phone">
                <span className="ring">
                  <Icon.Phone size={20} />
                </span>
                <span className="phone-num">{PHONE}</span>
              </a>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <div className="label">Mailing address</div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#fff",
                  fontFamily: "var(--mono)",
                }}
              >
                P.O. Box 8
                <br />
                Cottondale, AL 35453-0101
              </div>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <div className="label">Service area</div>
              <div style={{ color: "rgba(255,255,255,.85)", fontSize: 16, maxWidth: 380 }}>
                Cottondale, Tuscaloosa, McCalla and surrounding Tuscaloosa County areas.
              </div>
            </div>

            <div className="or">or</div>

            <div className="label" style={{ color: "rgba(255,255,255,.85)", fontSize: 13 }}>
              → Send a quote request with the form. We'll call you back.
            </div>
          </Reveal>

          <Reveal className="quote-form-col" delay={120}>
            <form className="quote-form" onSubmit={submit} noValidate>
              {status === "sent" ? (
                <div className="form-success">
                  <div className="check">
                    <Icon.Check size={28} />
                  </div>
                  <h3>Got it. We'll call you back.</h3>
                  <p>
                    Your request is in. We'll reach out at{" "}
                    <strong>{data.phone || "the number you gave"}</strong> as soon as we can. If it's
                    urgent, calling us is still the fastest way.
                  </p>
                  <div className="ref">REF · {ref}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                    <a href={PHONE_HREF} className="btn btn-red">
                      <Icon.Phone size={14} /> Call now
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={reset}>
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="field-row">
                    <div className={`field ${errors.name ? "err" : ""}`}>
                      <label htmlFor="qf-name">
                        Name <span className="req">*</span>
                      </label>
                      <input
                        id="qf-name"
                        type="text"
                        value={data.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="First and last"
                        autoComplete="name"
                      />
                      {errors.name && <div className="err-msg">{errors.name}</div>}
                    </div>
                    <div className={`field ${errors.phone ? "err" : ""}`}>
                      <label htmlFor="qf-phone">
                        Phone <span className="req">*</span>
                      </label>
                      <input
                        id="qf-phone"
                        type="tel"
                        value={data.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="(205) 555-0123"
                        autoComplete="tel"
                      />
                      {errors.phone && <div className="err-msg">{errors.phone}</div>}
                    </div>
                  </div>

                  <div className={`field ${errors.address ? "err" : ""}`}>
                    <label htmlFor="qf-addr">
                      Address <span className="req">*</span>
                    </label>
                    <input
                      id="qf-addr"
                      type="text"
                      value={data.address}
                      onChange={(e) => set("address", e.target.value)}
                      placeholder="Street, city"
                      autoComplete="street-address"
                    />
                    {errors.address && <div className="err-msg">{errors.address}</div>}
                  </div>

                  <div className={`field ${errors.service ? "err" : ""}`}>
                    <label>
                      Service needed <span className="req">*</span>
                    </label>
                    <div className="chips">
                      {SERVICES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`chip ${data.service === s ? "active" : ""} ${s === "Emergency" ? "urgent" : ""}`}
                          onClick={() => set("service", s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {errors.service && <div className="err-msg">{errors.service}</div>}
                  </div>

                  <div className="field">
                    <label htmlFor="qf-details">Short description</label>
                    <textarea
                      id="qf-details"
                      value={data.details}
                      onChange={(e) => set("details", e.target.value)}
                      placeholder="What's going on? Where in the house? When did it start?"
                    />
                  </div>

                  <div className="form-foot">
                    <p className="privacy">
                      We use your info to call you back about this job. We don't share it or send
                      marketing.
                    </p>
                    <button type="submit" className="btn btn-red" disabled={status === "sending"}>
                      {status === "sending" ? (
                        "Sending…"
                      ) : (
                        <>
                          Send request <Icon.Arrow />
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand-foot">
              <img src="/assets/snipes-logo.png" alt="" />
              <div>
                <div className="name">Snipes Plumbing</div>
                <div className="tag">Gas &amp; Mechanical · Cottondale, AL</div>
              </div>
            </div>
            <p className="desc">
              Family-run plumbing &amp; mechanical contractor serving Tuscaloosa County since 2006.
              Residential and commercial. Give us a call today for all your plumbing needs.
            </p>
            <a href={PHONE_HREF} className="big-call">
              <Icon.Phone size={20} /> {PHONE}
            </a>
          </div>

          <div>
            <h4>Services</h4>
            <a href="#services">Emergency plumbing</a>
            <a href="#services">Drain cleaning</a>
            <a href="#services">Sewer jetting</a>
            <a href="#services">Camera inspections</a>
            <a href="#services">Backflow testing</a>
            <a href="#services">Gas &amp; mechanical piping</a>
          </div>

          <div>
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#contact">Request a quote</a>
            <a href={PHONE_HREF}>Call dispatch</a>
            <a href="#area">Service area</a>
          </div>

          <div>
            <h4>Contact</h4>
            <a href={PHONE_HREF}>{PHONE}</a>
            <a href="#contact">
              P.O. Box 8
              <br />
              Cottondale, AL 35453
            </a>
            <div style={{ color: "rgba(255,255,255,.7)", padding: "4px 0", fontSize: 15 }}>
              Hours: <span style={{ color: "#fff" }}>By phone. Emergency calls welcome</span>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <div>© {new Date().getFullYear()} Snipes Plumbing &amp; Mechanical · Cottondale, AL</div>
          <div>Licensed &amp; insured · Locally owned since 2006</div>
        </div>
      </div>
    </footer>
  );
}

export function CallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth > 720) {
        setShow(false);
        return;
      }
      const hero = document.getElementById("home");
      if (!hero) {
        setShow(true);
        return;
      }
      const heroBottom = hero.getBoundingClientRect().bottom;
      setShow(heroBottom <= 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a href={PHONE_HREF} className={`call-bar ${show ? "show" : ""}`} aria-label={`Call ${PHONE} now`}>
      <Icon.Phone size={16} />
      <span>
        Call <span className="phone-num">{PHONE}</span>
      </span>
    </a>
  );
}
