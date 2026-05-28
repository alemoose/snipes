// ===================== Snipes — App =====================

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#e6232f",
  "maroon": "#5a1a2a",
  "heroVariant": "default",
  "showMarquee": true,
  "showReviews": true,
  "headline": "default"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = window.useTweaks(DEFAULTS);

  // Apply color tokens live
  React.useEffect(() => {
    document.documentElement.style.setProperty("--red", tweaks.accent);
    document.documentElement.style.setProperty("--maroon", tweaks.maroon);
  }, [tweaks.accent, tweaks.maroon]);

  // Toggle the marquee
  React.useEffect(() => {
    document.querySelectorAll(".marquee").forEach(el => {
      el.style.display = tweaks.showMarquee ? "" : "none";
    });
  }, [tweaks.showMarquee]);

  return (
    <>
      <Header />
      <main id="main">
        <Hero tweaks={tweaks} headline={tweaks.headline} />
        <TrustStrip />
        <Services />
        <About />
        <ServiceArea />
        {tweaks.showReviews && <Reviews />}
        <QuoteForm />
      </main>
      <Footer />
      <CallBar />

      <window.TweaksPanel title="Tweaks">
        <window.TweakSection label="Brand colors">
          <window.TweakColor
            label="Accent (CTA red)"
            value={tweaks.accent}
            onChange={v => setTweak("accent", v)}
            options={["#e6232f", "#c81824", "#d94f24", "#b81d3f"]}
          />
          <window.TweakColor
            label="Primary (maroon)"
            value={tweaks.maroon}
            onChange={v => setTweak("maroon", v)}
            options={["#5a1a2a", "#3d101c", "#702030", "#4a1a3a"]}
          />
        </window.TweakSection>

        <window.TweakSection label="Sections">
          <window.TweakToggle
            label="Service marquee"
            value={tweaks.showMarquee}
            onChange={v => setTweak("showMarquee", v)}
          />
          <window.TweakToggle
            label="Reviews placeholder"
            value={tweaks.showReviews}
            onChange={v => setTweak("showReviews", v)}
          />
        </window.TweakSection>

        <window.TweakSection label="Headline">
          <window.TweakSelect
            label="Variant"
            value={tweaks.headline}
            onChange={v => setTweak("headline", v)}
            options={[
              { value: "default", label: "Done right" },
              { value: "trusted", label: "Trusted local" },
              { value: "call",    label: "Call today" },
            ]}
          />
        </window.TweakSection>
      </window.TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
