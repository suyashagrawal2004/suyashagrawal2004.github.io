import { Footer, Nav } from "@/components/site/Chrome";
import { Hero, WhyHire } from "@/components/site/Hero";
import { ShortVersion, Work } from "@/components/site/Work";
import { About, Contact, Credentials, Journey } from "@/components/site/Story";
import { Assembly } from "@/components/site/Assembly";
import { Intro } from "@/components/site/Intro";

export default function Page() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Assembly />
        <WhyHire />
        <Work />
        <ShortVersion />
        <Journey />
        <Credentials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
