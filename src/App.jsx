import {
  Header,
  Hero,
  HeroMarquee,
  TrustStrip,
  Services,
  About,
  ServiceArea,
  Reviews,
  QuoteForm,
  Footer,
  CallBar,
} from "./sections";

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero headline="default" />
        <HeroMarquee />
        <TrustStrip />
        <Services />
        <About />
        <ServiceArea />
        <Reviews />
        <QuoteForm />
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
